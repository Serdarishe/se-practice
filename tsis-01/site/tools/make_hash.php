<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
$password = rtrim((string) fgets(STDIN), "\r\n");
if (strlen($password) < 16 || strlen($password) > 72) {
    fwrite(STDERR, "Provide a password of 16 to 72 bytes on standard input.\n");
    exit(1);
}
echo password_hash($password, PASSWORD_DEFAULT) . PHP_EOL;
