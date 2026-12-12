<?php
declare(strict_types=1);

const LANGUAGES = ['kk', 'ru', 'en'];
const PAGES = ['home', 'about', 'projects', 'activities', 'plans', 'contact', 'privacy'];

function escape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function redirect(string $url, int $status = 303): never
{
    header('Location: ' . $url, true, $status);
    exit;
}

function pagePath(string $language, string $page): string
{
    return '/' . $language . '/' . ($page === 'home' ? '' : $page . '/');
}

function preferredLanguage(string $header): string
{
    $best = 'en';
    $weight = 0.0;
    foreach (explode(',', substr($header, 0, 2048)) as $entry) {
        [$tag, $quality] = array_pad(explode(';', trim($entry), 2), 2, '');
        $language = strtolower(explode('-', trim($tag), 2)[0]);
        $score = $quality === '' ? 1.0 : (preg_match('/^q=(0(?:\.\d{1,3})?|1(?:\.0{1,3})?)$/iD', trim($quality), $match) ? (float) $match[1] : 0.0);
        if ($score > $weight && in_array($language, LANGUAGES, true)) {
            $best = $language;
            $weight = $score;
        }
    }
    return $best;
}

function config(): array
{
    static $data;
    if ($data === null) {
        $path = __DIR__ . '/config.php';
        $data = is_file($path) ? require $path : [];
    }
    return $data;
}

function configured(): bool
{
    $data = config();
    foreach (['dsn', 'db_user', 'db_password', 'admin_email', 'admin_password_hash', 'rate_secret'] as $key) {
        if (!isset($data[$key]) || !is_string($data[$key]) || $data[$key] === '') {
            return false;
        }
    }
    return str_starts_with($data['dsn'], 'mysql:') && strlen($data['rate_secret']) >= 32 &&
        filter_var($data['admin_email'], FILTER_VALIDATE_EMAIL) !== false &&
        password_get_info($data['admin_password_hash'])['algo'] !== null;
}

function database(): PDO
{
    static $pdo;
    if (!$pdo) {
        $data = config();
        $pdo = new PDO($data['dsn'], $data['db_user'], $data['db_password'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        $pdo->exec("SET time_zone = '+00:00'");
    }
    return $pdo;
}

function startSession(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    $secure = config()['secure_cookies'] ?? true;
    session_name('serdar_portfolio');
    session_start([
        'use_strict_mode' => 1,
        'use_only_cookies' => 1,
        'cookie_secure' => $secure,
        'cookie_httponly' => 1,
        'cookie_samesite' => 'Lax',
        'cookie_path' => '/',
    ]);
    if (isset($_SESSION['owner_seen']) && time() - $_SESSION['owner_seen'] > 1800) {
        unset($_SESSION['owner_seen']);
        session_regenerate_id(true);
    }
}

function csrf(): string
{
    return $_SESSION['csrf'] ??= bin2hex(random_bytes(32));
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

function csrfValid(): bool
{
    return isset($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], field('csrf'));
}

function owner(): bool
{
    return isset($_SESSION['owner_seen']);
}

function clearSession(): void
{
    $_SESSION = [];
    $cookie = session_get_cookie_params();
    setcookie(session_name(), '', [
        'expires' => time() - 3600,
        'path' => $cookie['path'],
        'secure' => $cookie['secure'],
        'httponly' => $cookie['httponly'],
        'samesite' => 'Lax',
    ]);
    session_destroy();
}

function lengthBetween(string $value, int $min, int $max): bool
{
    return strlen($value) <= 4 * $max && preg_match('/^.{'. $min . ',' . $max . '}$/usD', $value) === 1;
}

function withinLimit(PDO $db, string $purpose, int $maximum, int $seconds): bool
{
    $table = match ($purpose) {
        'contact' => 'contact_attempts',
        'login' => 'login_attempts',
    };
    $address = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $packed = inet_pton($address);
    $fingerprint = hash_hmac('sha256', $packed === false ? $address : $packed, config()['rate_secret']);
    $now = time();
    $db->beginTransaction();
    try {
        $ensure = $db->prepare("INSERT INTO $table (fingerprint, times, updated_at) VALUES (?, '[]', UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE fingerprint = fingerprint");
        $ensure->execute([$fingerprint]);
        $read = $db->prepare("SELECT times FROM $table WHERE fingerprint = ? FOR UPDATE");
        $read->execute([$fingerprint]);
        $times = json_decode((string) $read->fetchColumn(), true, flags: JSON_THROW_ON_ERROR);
        $recent = array_values(array_filter($times, static fn(int $time): bool => $time > $now - $seconds));
        $allowed = count($recent) < $maximum;
        if ($allowed) {
            $recent[] = $now;
            $update = $db->prepare("UPDATE $table SET times = ?, updated_at = UTC_TIMESTAMP() WHERE fingerprint = ?");
            $update->execute([json_encode($recent, JSON_THROW_ON_ERROR), $fingerprint]);
        }
        $db->commit();
        // An indexed bounded cleanup keeps old fingerprints out of the active database.
        $db->exec("DELETE FROM $table WHERE updated_at < UTC_TIMESTAMP() - INTERVAL 1 DAY LIMIT 100");
        return $allowed;
    } catch (Throwable $error) {
        if ($db->inTransaction()) {
            $db->rollBack();
        }
        throw $error;
    }
}
