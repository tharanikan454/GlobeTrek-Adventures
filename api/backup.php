<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

try {
    require_role(['admin']);
    $pdo = db();
    $tables = [
        'users',
        'packages',
        'package_versions',
        'package_alerts',
        'bookings',
        'customer_queries',
        'travel_coordination',
        'notifications',
        'issue_escalations',
        'activity_logs',
    ];
    $backup = [
        'generated_at' => date('c'),
        'database' => DB_NAME,
        'tables' => [],
    ];

    foreach ($tables as $table) {
        $backup['tables'][$table] = $pdo->query('SELECT * FROM ' . $table)->fetchAll();
    }

    header('Content-Type: application/json');
    header('Content-Disposition: attachment; filename="globetrek-backup-' . date('Ymd-His') . '.json"');
    echo json_encode($backup, JSON_PRETTY_PRINT);
    exit;
} catch (Throwable $error) {
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}
