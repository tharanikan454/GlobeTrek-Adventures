<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

try {
    require_role(['admin']);
    $pdo = db();

    $summary = [
        'total_users' => (int) $pdo->query("SELECT COUNT(*) FROM users WHERE role = 'customer'")->fetchColumn(),
        'total_staff' => (int) $pdo->query("SELECT COUNT(*) FROM users WHERE role = 'staff'")->fetchColumn(),
        'total_bookings' => (int) $pdo->query('SELECT COUNT(*) FROM bookings')->fetchColumn(),
        'total_revenue' => (float) $pdo->query("SELECT COALESCE(SUM(total_amount), 0) FROM bookings WHERE status IN ('confirmed','completed')")->fetchColumn(),
        'pending_bookings' => (int) $pdo->query("SELECT COUNT(*) FROM bookings WHERE status = 'pending'")->fetchColumn(),
        'new_queries' => (int) $pdo->query("SELECT COUNT(*) FROM customer_queries WHERE status = 'new'")->fetchColumn(),
    ];

    $popular = $pdo->query("
        SELECT p.name, p.destination, COUNT(b.id) AS booking_count, COALESCE(SUM(b.total_amount), 0) AS revenue
        FROM packages p
        LEFT JOIN bookings b ON b.package_id = p.id
        GROUP BY p.id, p.name, p.destination
        ORDER BY booking_count DESC, revenue DESC
        LIMIT 10
    ")->fetchAll();

    $sales = $pdo->query("
        SELECT status, COUNT(*) AS booking_count, COALESCE(SUM(total_amount), 0) AS total_amount
        FROM bookings
        GROUP BY status
        ORDER BY status
    ")->fetchAll();

    $destinations = $pdo->query("
        SELECT p.destination, COUNT(b.id) AS booking_count, COALESCE(SUM(b.total_amount), 0) AS revenue
        FROM packages p
        LEFT JOIN bookings b ON b.package_id = p.id
        GROUP BY p.destination
        ORDER BY booking_count DESC, revenue DESC
    ")->fetchAll();

    $monthly = $pdo->query("
        SELECT DATE_FORMAT(created_at, '%Y-%m') AS month, COUNT(*) AS booking_count, COALESCE(SUM(total_amount), 0) AS revenue
        FROM bookings
        GROUP BY DATE_FORMAT(created_at, '%Y-%m')
        ORDER BY month DESC
        LIMIT 12
    ")->fetchAll();

    $customerBehavior = $pdo->query("
        SELECT customer_email, customer_name, COUNT(*) AS booking_count, COALESCE(SUM(total_amount), 0) AS total_spend
        FROM bookings
        GROUP BY customer_email, customer_name
        ORDER BY booking_count DESC, total_spend DESC
        LIMIT 10
    ")->fetchAll();

    if (($_GET['export'] ?? '') === 'csv') {
        header('Content-Type: text/csv');
        header('Content-Disposition: attachment; filename="globetrek-reports-' . date('Ymd-His') . '.csv"');
        $out = fopen('php://output', 'w');
        fputcsv($out, ['Report', 'Name', 'Count', 'Revenue']);
        foreach ($popular as $row) {
            fputcsv($out, ['Popular Package', $row['name'] . ' - ' . $row['destination'], $row['booking_count'], $row['revenue']]);
        }
        foreach ($destinations as $row) {
            fputcsv($out, ['Destination', $row['destination'], $row['booking_count'], $row['revenue']]);
        }
        foreach ($sales as $row) {
            fputcsv($out, ['Sales Status', $row['status'], $row['booking_count'], $row['total_amount']]);
        }
        fclose($out);
        exit;
    }

    json_response([
        'success' => true,
        'summary' => $summary,
        'popular_packages' => $popular,
        'sales_reports' => $sales,
        'destination_reports' => $destinations,
        'monthly_reports' => $monthly,
        'customer_behavior' => $customerBehavior,
    ]);
} catch (Throwable $error) {
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}
