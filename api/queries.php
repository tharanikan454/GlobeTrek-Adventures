<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

$method = $_SERVER['REQUEST_METHOD'];
$data = request_data();

try {
    $pdo = db();

    if ($method === 'GET') {
        require_role(['admin', 'staff']);
        $rows = $pdo->query('SELECT * FROM customer_queries ORDER BY created_at DESC')->fetchAll();
        json_response(['success' => true, 'queries' => $rows]);
    }

    if ($method === 'POST') {
        $user = current_user();
        $fullName = clean_string($data['fullName'] ?? $data['full_name'] ?? $data['name'] ?? '');
        $email = strtolower(clean_string($data['email'] ?? ''));
        $phone = nullable_string($data['phone'] ?? '');
        $subject = clean_string($data['subject'] ?? 'Travel inquiry');
        $message = clean_string($data['message'] ?? '');

        if ($user && $fullName === '') {
            $fullName = $user['name'];
        }
        if ($user && $email === '') {
            $email = $user['email'];
        }
        if ($user && !$phone) {
            $phone = $user['phone'];
        }

        if ($fullName === '' || $email === '' || $subject === '' || $message === '') {
            json_response(['success' => false, 'message' => 'Please complete name, email, subject, and message.'], 422);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            json_response(['success' => false, 'message' => 'Please enter a valid email address.'], 422);
        }

        $stmt = $pdo->prepare('
            INSERT INTO customer_queries (user_id, full_name, email, phone, subject, message)
            VALUES (?, ?, ?, ?, ?, ?)
        ');
        $stmt->execute([$user['id'] ?? null, $fullName, $email, $phone, $subject, $message]);

        json_response(['success' => true, 'message' => 'Your inquiry has been sent.']);
    }

    if ($method === 'PATCH' || $method === 'PUT') {
        require_role(['admin', 'staff']);
        $id = (int) ($data['id'] ?? $_GET['id'] ?? 0);
        $reply = nullable_string($data['reply'] ?? '');
        $status = clean_string($data['status'] ?? ($reply ? 'replied' : 'new'));
        $allowed = ['new', 'replied', 'closed'];

        if ($id <= 0 || !in_array($status, $allowed, true)) {
            json_response(['success' => false, 'message' => 'Valid query id and status are required.'], 422);
        }

        $stmt = $pdo->prepare('UPDATE customer_queries SET reply = ?, status = ?, replied_at = IF(? IS NULL, replied_at, NOW()) WHERE id = ?');
        $stmt->execute([$reply, $status, $reply, $id]);
        json_response(['success' => true, 'message' => 'Query updated.']);
    }

    if ($method === 'DELETE') {
        require_role(['admin']);
        $id = (int) ($_GET['id'] ?? $data['id'] ?? 0);
        if ($id <= 0) {
            json_response(['success' => false, 'message' => 'Query id is required.'], 422);
        }

        $stmt = $pdo->prepare('DELETE FROM customer_queries WHERE id = ?');
        $stmt->execute([$id]);
        json_response(['success' => true, 'message' => 'Query deleted.']);
    }

    json_response(['success' => false, 'message' => 'Invalid request method.'], 405);
} catch (Throwable $error) {
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}

