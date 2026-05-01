<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

$method = $_SERVER['REQUEST_METHOD'];
$data = request_data();

try {
    $pdo = db();
    $admin = require_role(['admin']);

    if ($method === 'GET') {
        if (($_GET['logs'] ?? '') === '1') {
            $rows = $pdo->query("
                SELECT l.*, CONCAT(u.first_name, ' ', u.last_name) AS user_name, u.email
                FROM activity_logs l
                LEFT JOIN users u ON u.id = l.user_id
                ORDER BY l.created_at DESC
                LIMIT 150
            ")->fetchAll();
            json_response(['success' => true, 'logs' => $rows]);
        }

        $role = clean_string($_GET['role'] ?? 'all');
        $params = [];
        $sql = 'SELECT id, first_name, last_name, email, phone, role, staff_role, permissions, status, last_login, created_at FROM users';

        if (in_array($role, ['staff', 'customer', 'admin'], true)) {
            $sql .= ' WHERE role = ?';
            $params[] = $role;
        }

        $sql .= ' ORDER BY created_at DESC';
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);

        json_response(['success' => true, 'users' => $stmt->fetchAll()]);
    }

    if ($method === 'POST') {
        $firstName = clean_string($data['firstName'] ?? $data['first_name'] ?? '');
        $lastName = clean_string($data['lastName'] ?? $data['last_name'] ?? '');
        $email = strtolower(clean_string($data['email'] ?? ''));
        $phone = nullable_string($data['phone'] ?? '');
        $password = (string) ($data['password'] ?? '');
        $role = clean_string($data['role'] ?? 'staff');
        $staffRole = nullable_string($data['staff_role'] ?? $data['staffRole'] ?? 'Support Staff');
        $permissions = $data['permissions'] ?? [];
        if (is_string($permissions)) {
            $permissions = array_filter(array_map('trim', explode(',', $permissions)));
        }

        if (!in_array($role, ['staff', 'customer'], true)) {
            $role = 'staff';
        }

        if ($firstName === '' || $lastName === '' || $email === '' || $password === '') {
            json_response(['success' => false, 'message' => 'First name, last name, email, and password are required.'], 422);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            json_response(['success' => false, 'message' => 'Please enter a valid email address.'], 422);
        }

        if (strlen($password) < 6) {
            json_response(['success' => false, 'message' => 'Password must be at least 6 characters.'], 422);
        }

        $stmt = $pdo->prepare('INSERT INTO users (first_name, last_name, email, phone, password_hash, role, staff_role, permissions) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([$firstName, $lastName, $email, $phone, password_hash($password, PASSWORD_DEFAULT), $role, $role === 'staff' ? $staffRole : null, json_encode(array_values($permissions))]);

        log_activity('create_user', 'user', (int) $pdo->lastInsertId(), ['role' => $role, 'staff_role' => $staffRole]);
        json_response(['success' => true, 'message' => ucfirst($role) . ' account added.']);
    }

    if ($method === 'PATCH' || $method === 'PUT') {
        $id = (int) ($data['id'] ?? $_GET['id'] ?? 0);
        if ($id <= 0) {
            json_response(['success' => false, 'message' => 'User id is required.'], 422);
        }

        if ($id === (int) $admin['id'] && isset($data['status']) && $data['status'] === 'blocked') {
            json_response(['success' => false, 'message' => 'You cannot block your own admin account.'], 422);
        }

        $fields = [];
        $values = [];

        foreach ([
            'firstName' => 'first_name',
            'first_name' => 'first_name',
            'lastName' => 'last_name',
            'last_name' => 'last_name',
            'email' => 'email',
            'phone' => 'phone',
            'status' => 'status',
            'role' => 'role',
            'staff_role' => 'staff_role',
            'staffRole' => 'staff_role',
        ] as $input => $column) {
            if (!array_key_exists($input, $data)) {
                continue;
            }

            $value = clean_string((string) $data[$input]);
            if ($column === 'status' && !in_array($value, ['active', 'blocked'], true)) {
                continue;
            }
            if ($column === 'role' && !in_array($value, ['staff', 'customer'], true)) {
                continue;
            }

            $fields[$column] = "$column = ?";
            $values[$column] = $column === 'email' ? strtolower($value) : $value;
        }

        if (array_key_exists('permissions', $data)) {
            $permissions = $data['permissions'];
            if (is_string($permissions)) {
                $permissions = array_filter(array_map('trim', explode(',', $permissions)));
            }
            $fields['permissions'] = 'permissions = ?';
            $values['permissions'] = json_encode(array_values(is_array($permissions) ? $permissions : []));
        }

        if (isset($data['password']) && (string) $data['password'] !== '') {
            if (strlen((string) $data['password']) < 6) {
                json_response(['success' => false, 'message' => 'Password must be at least 6 characters.'], 422);
            }
            $fields['password_hash'] = 'password_hash = ?';
            $values['password_hash'] = password_hash((string) $data['password'], PASSWORD_DEFAULT);
        }

        if (!$fields) {
            json_response(['success' => false, 'message' => 'No user changes provided.'], 422);
        }

        $sql = 'UPDATE users SET ' . implode(', ', array_values($fields)) . ' WHERE id = ?';
        $ordered = array_values($values);
        $ordered[] = $id;

        $stmt = $pdo->prepare($sql);
        $stmt->execute($ordered);
        log_activity('update_user', 'user', $id, ['fields' => array_keys($fields)]);
        json_response(['success' => true, 'message' => 'User updated.']);
    }

    if ($method === 'DELETE') {
        $id = (int) ($_GET['id'] ?? $data['id'] ?? 0);
        if ($id <= 0) {
            json_response(['success' => false, 'message' => 'User id is required.'], 422);
        }

        if ($id === (int) $admin['id']) {
            json_response(['success' => false, 'message' => 'You cannot delete your own admin account.'], 422);
        }

        $stmt = $pdo->prepare('DELETE FROM users WHERE id = ?');
        $stmt->execute([$id]);
        log_activity('delete_user', 'user', $id);
        json_response(['success' => true, 'message' => 'User removed.']);
    }

    json_response(['success' => false, 'message' => 'Invalid request method.'], 405);
} catch (Throwable $error) {
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}
