<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

$action = $_GET['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];
$data = request_data();

try {
    if ($action === 'me') {
        json_response(['success' => true, 'user' => current_user()]);
    }

    if ($action === 'logout') {
        $_SESSION = [];
        session_destroy();
        json_response(['success' => true, 'message' => 'Logged out successfully.']);
    }

    if ($method !== 'POST') {
        json_response(['success' => false, 'message' => 'Invalid request method.'], 405);
    }

    if ($action === 'register') {
        $firstName = clean_string($data['firstName'] ?? $data['first_name'] ?? '');
        $lastName = clean_string($data['lastName'] ?? $data['last_name'] ?? '');
        $email = strtolower(clean_string($data['email'] ?? $data['registerEmail'] ?? ''));
        $phone = clean_string($data['phone'] ?? $data['phoneNumber'] ?? '');
        $password = (string) ($data['password'] ?? $data['registerPassword'] ?? '');

        if ($firstName === '' || $lastName === '' || $email === '' || $phone === '' || $password === '') {
            json_response(['success' => false, 'message' => 'Please complete all registration details.'], 422);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            json_response(['success' => false, 'message' => 'Please enter a valid email address.'], 422);
        }

        if (strlen($password) < 6) {
            json_response(['success' => false, 'message' => 'Password must be at least 6 characters.'], 422);
        }

        $pdo = db();
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            json_response(['success' => false, 'message' => 'This email is already registered.'], 409);
        }

        $stmt = $pdo->prepare('INSERT INTO users (first_name, last_name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?, ?)');
        $stmt->execute([$firstName, $lastName, $email, $phone, password_hash($password, PASSWORD_DEFAULT), 'customer']);

        json_response(['success' => true, 'message' => 'Account created successfully. Please login.']);
    }

    if ($action === 'login') {
        $identity = strtolower(clean_string($data['identity'] ?? $data['loginIdentity'] ?? ''));
        $password = (string) ($data['password'] ?? $data['loginPassword'] ?? '');

        if ($identity === '' || $password === '') {
            json_response(['success' => false, 'message' => 'Please enter your email/name and password.'], 422);
        }

        $stmt = db()->prepare("
            SELECT *
            FROM users
            WHERE LOWER(email) = ?
               OR LOWER(first_name) = ?
               OR LOWER(CONCAT(first_name, ' ', last_name)) = ?
            LIMIT 1
        ");
        $stmt->execute([$identity, $identity, $identity]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            json_response(['success' => false, 'message' => 'Invalid login details.'], 401);
        }

        if ($user['status'] !== 'active') {
            json_response(['success' => false, 'message' => 'This account is blocked. Please contact admin.'], 403);
        }

        $_SESSION['user'] = [
            'id' => (int) $user['id'],
            'first_name' => $user['first_name'],
            'last_name' => $user['last_name'],
            'name' => trim($user['first_name'] . ' ' . $user['last_name']),
            'email' => $user['email'],
            'phone' => $user['phone'],
            'role' => $user['role'],
            'staff_role' => $user['staff_role'] ?? null,
            'permissions' => decode_json_list($user['permissions'] ?? null),
            'status' => $user['status'],
        ];

        $pdo = db();
        $stmt = $pdo->prepare('UPDATE users SET last_login = NOW() WHERE id = ?');
        $stmt->execute([(int) $user['id']]);
        log_activity('login', 'user', (int) $user['id'], ['role' => $user['role']]);

        json_response(['success' => true, 'message' => 'Login successful.', 'user' => $_SESSION['user']]);
    }

    json_response(['success' => false, 'message' => 'Unknown auth action.'], 404);
} catch (Throwable $error) {
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}
