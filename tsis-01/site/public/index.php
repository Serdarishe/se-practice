<?php
declare(strict_types=1);

const PORTFOLIO_ASSETS_DIR = __DIR__ . '/assets';

$app = dirname(__DIR__) . '/app';
if (!is_file($app . '/bootstrap.php')) {
    $app = __DIR__ . '/app'; // Shared hosting upload with app/.htaccess.
}
require $app . '/bootstrap.php';
require $app . '/pages.php';

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';
$method = $_SERVER['REQUEST_METHOD'];
$language = preferredLanguage($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '');
if ($path === '/' && $method === 'GET') {
    header('Vary: Accept-Language');
    redirect(pagePath($language, 'home'), 302);
}

$admin = preg_match('~^/admin/(login|inbox|logout)\.php$~D', $path, $match) === 1 ? $match[1] : null;
$page = 'missing';
if (preg_match('~^/(kk|ru|en)(?:/([a-z]+))?/?$~D', $path, $match)) {
    $language = $match[1];
    $candidate = $match[2] ?? 'home';
    if (in_array($candidate, PAGES, true)) {
        $page = $candidate;
        if ($method === 'GET' && $path !== pagePath($language, $page)) {
            redirect(pagePath($language, $page), 302);
        }
    }
} elseif (preg_match('~^/(kk|ru|en)(?:/|$)~D', $path, $match)) {
    $language = $match[1];
}

if ($admin !== null) {
    $requested = $_GET['lang'] ?? '';
    if (in_array($requested, LANGUAGES, true)) {
        $language = $requested;
    }
    header('Cache-Control: no-store');
    $strings = require $app . '/lang/' . $language . '.php';
    try {
        handleAdmin($strings, $language, $admin, $method);
    } catch (PDOException $error) {
        http_response_code(503);
        renderPage($strings, $language, 'error');
    }
    exit;
}
if (!in_array($method, ['GET', 'HEAD'], true) && !($page === 'contact' && $method === 'POST')) {
    header('Allow: ' . ($page === 'contact' ? 'GET, HEAD, POST' : 'GET, HEAD'));
    http_response_code(405);
    $page = 'error';
} elseif ($page === 'missing') {
    http_response_code(404);
}

$strings = require $app . '/lang/' . $language . '.php';
$data = [];
if ($page === 'contact') {
    header('Cache-Control: no-store');
    if (configured()) {
        startSession();
        try {
            $data = handleContact($language, $method);
        } catch (PDOException $error) {
            http_response_code(503);
            $data = ['errors' => ['unavailable'], 'fields' => contactFields()];
        }
    } else {
        http_response_code(503);
    }
}
renderPage($strings, $language, $page, $data);

function contactFields(): array
{
    $fields = [];
    foreach (['name' => 320, 'email' => 254, 'message' => 8000] as $key => $limit) {
        $value = field($key);
        $fields[$key] = strlen($value) <= $limit ? $value : '';
    }
    return $fields;
}

function handleContact(string $language, string $method): array
{
    if ($method !== 'POST') {
        $success = !empty($_SESSION['contact_success']);
        unset($_SESSION['contact_success']);
        return ['success' => $success];
    }
    $fields = contactFields();
    if (!csrfValid()) {
        http_response_code(403);
        return ['errors' => ['csrf_error'], 'fields' => $fields];
    }
    $errors = [];
    if (!lengthBetween($fields['name'], 1, 80)) {
        $errors[] = 'name_error';
    }
    if (!filter_var($fields['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'email_error';
    }
    if (!lengthBetween($fields['message'], 10, 2000)) {
        $errors[] = 'message_error';
    }
    if (($_POST['website'] ?? '') !== '') {
        http_response_code(400);
        return ['errors' => ['form_error'], 'fields' => $fields];
    }
    if ($errors) {
        http_response_code(422);
        return ['errors' => $errors, 'fields' => $fields];
    }
    $db = database();
    if (!withinLimit($db, 'contact', 3, 3600)) {
        http_response_code(429);
        return ['errors' => ['rate_error'], 'fields' => $fields];
    }
    $insert = $db->prepare('INSERT INTO messages (name, email, body) VALUES (?, ?, ?)');
    $insert->execute([$fields['name'], $fields['email'], $fields['message']]);
    $_SESSION['contact_success'] = true;
    redirect(pagePath($language, 'contact'));
}

function adminPath(string $destination, string $language): string
{
    return '/admin/' . $destination . '.php?lang=' . $language;
}

function handleAdmin(array $strings, string $language, string $admin, string $method): void
{
    if (!in_array($method, ['GET', 'HEAD', 'POST'], true) || ($admin === 'logout' && $method !== 'POST')) {
        header('Allow: ' . ($admin === 'logout' ? 'POST' : 'GET, HEAD, POST'));
        http_response_code(405);
        renderPage($strings, $language, 'error');
        return;
    }
    startSession();
    if ($admin !== 'login' && !owner()) {
        redirect(adminPath('login', $language));
    }
    if (!configured()) {
        http_response_code(503);
        renderPage($strings, $language, 'error');
        return;
    }
    if ($method === 'POST' && !csrfValid()) {
        http_response_code(403);
        renderPage($strings, $language, 'error', ['errors' => ['csrf_error']]);
        return;
    }
    if ($admin === 'logout') {
        clearSession();
        redirect(adminPath('login', $language));
    }
    if ($admin === 'login') {
        if (owner()) {
            redirect(adminPath('inbox', $language));
        }
        $errors = [];
        if ($method === 'POST') {
            if (!withinLimit(database(), 'login', 5, 900)) {
                http_response_code(429);
                $errors[] = 'login_rate';
            } else {
                $email = field('email');
                $password = $_POST['password'] ?? '';
                $cfg = config();
                $match = is_string($password) && strlen($password) <= 1024 && password_verify($password, $cfg['admin_password_hash']);
                if ($match && hash_equals(strtolower($cfg['admin_email']), strtolower($email))) {
                    session_regenerate_id(true);
                    $_SESSION = ['owner_seen' => time()];
                    redirect(adminPath('inbox', $language));
                }
                http_response_code(401);
                $errors[] = 'login_error';
            }
        }
        renderPage($strings, $language, 'login', ['errors' => $errors]);
        return;
    }
    $_SESSION['owner_seen'] = time();
    $db = database();
    if ($method === 'POST') {
        $id = field('id');
        if (!preg_match('/^[1-9][0-9]{0,19}$/D', $id)) {
            http_response_code(400);
            renderPage($strings, $language, 'error');
            return;
        }
        $delete = $db->prepare('DELETE FROM messages WHERE id = ?');
        $delete->execute([$id]);
        redirect(adminPath('inbox', $language));
    }
    $before = $_GET['before'] ?? '';
    $hasCursor = is_string($before) && preg_match('/^[1-9][0-9]{0,19}$/D', $before);
    $select = $db->prepare('SELECT id, name, email, body, created_at FROM messages' .
        ($hasCursor ? ' WHERE id < ?' : '') . ' ORDER BY id DESC LIMIT 51');
    $select->execute($hasCursor ? [$before] : []);
    $messages = $select->fetchAll();
    $more = count($messages) > 50;
    if ($more) {
        array_pop($messages);
    }
    renderPage($strings, $language, 'inbox', ['messages' => $messages, 'more' => $more]);
}
