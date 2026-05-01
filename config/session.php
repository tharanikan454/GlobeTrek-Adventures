<?php
declare(strict_types=1);

require_once __DIR__ . '/database.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function request_data(): array
{
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';

    if (stripos($contentType, 'application/json') !== false) {
        $raw = file_get_contents('php://input');
        $data = json_decode($raw ?: '{}', true);
        return is_array($data) ? $data : [];
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'GET' && empty($_POST)) {
        $raw = file_get_contents('php://input');
        parse_str($raw ?: '', $parsed);
        return is_array($parsed) ? $parsed : [];
    }

    return $_POST;
}

function json_response(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($payload);
    exit;
}

function current_user(): ?array
{
    return $_SESSION['user'] ?? null;
}

function require_login(): array
{
    $user = current_user();

    if (!$user) {
        json_response(['success' => false, 'message' => 'Please login first.'], 401);
    }

    return $user;
}

function require_role(array $roles): array
{
    $user = require_login();

    if (!in_array($user['role'], $roles, true)) {
        json_response(['success' => false, 'message' => 'You do not have permission for this action.'], 403);
    }

    return $user;
}

function user_permissions(): array
{
    $user = current_user();
    if (!$user || empty($user['permissions'])) {
        return [];
    }

    if (is_array($user['permissions'])) {
        return $user['permissions'];
    }

    $decoded = json_decode((string) $user['permissions'], true);
    return is_array($decoded) ? $decoded : [];
}

function has_permission(string $permission): bool
{
    $user = current_user();
    if (!$user) {
        return false;
    }

    if ($user['role'] === 'admin') {
        return true;
    }

    return in_array($permission, user_permissions(), true);
}

function log_activity(string $action, string $entityType, ?int $entityId = null, array $details = []): void
{
    try {
        $user = current_user();
        $stmt = db()->prepare('
            INSERT INTO activity_logs (user_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?)
        ');
        $stmt->execute([
            $user['id'] ?? null,
            $action,
            $entityType,
            $entityId,
            json_encode($details),
            $_SERVER['REMOTE_ADDR'] ?? null,
        ]);
    } catch (Throwable $error) {
        // Activity logging should never block the main action.
    }
}

function page_require_role(array $roles): array
{
    $user = current_user();

    if (!$user || !in_array($user['role'], $roles, true)) {
        header('Location: ../login.html');
        exit;
    }

    return $user;
}

function clean_string(?string $value): string
{
    return trim((string) $value);
}

function nullable_string(?string $value): ?string
{
    $clean = clean_string($value);
    return $clean === '' ? null : $clean;
}

function decode_json_list(?string $value): array
{
    if (!$value) {
        return [];
    }

    $decoded = json_decode($value, true);
    return is_array($decoded) ? $decoded : [];
}

function decode_json_object(?string $value): array
{
    if (!$value) {
        return [];
    }

    $decoded = json_decode($value, true);
    return is_array($decoded) ? $decoded : [];
}

function encode_list($value): string
{
    if (is_array($value)) {
        return json_encode(array_values($value));
    }

    if (is_string($value)) {
        $trimmed = trim($value);
        if ($trimmed !== '' && $trimmed[0] === '[') {
            $decoded = json_decode($trimmed, true);
            if (is_array($decoded)) {
                return json_encode(array_values($decoded));
            }
        }
        $items = array_filter(array_map('trim', preg_split('/\r\n|\r|\n|,/', $value)));
        return json_encode(array_values($items));
    }

    return json_encode([]);
}
