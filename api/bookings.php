<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

function booking_payload(array $row): array
{
    return [
        'id' => (int) $row['id'],
        'package_id' => (int) $row['package_id'],
        'package_name' => $row['package_name'] ?? null,
        'destination' => $row['destination'] ?? null,
        'customer_name' => $row['customer_name'],
        'customer_email' => $row['customer_email'],
        'customer_phone' => $row['customer_phone'],
        'travel_date' => $row['travel_date'],
        'travelers' => (int) $row['travelers'],
        'total_amount' => (float) $row['total_amount'],
        'status' => $row['status'],
        'payment_status' => $row['payment_status'] ?? 'pending',
        'payment_reference' => $row['payment_reference'] ?? null,
        'seats_deducted' => (int) ($row['seats_deducted'] ?? 0),
        'staff_note' => $row['staff_note'],
        'notification_status' => $row['notification_status'] ?? 'not_sent',
        'created_at' => $row['created_at'],
    ];
}

function effective_package_price(array $package): float
{
    $base = (float) ($package['base_price'] ?: $package['price']);
    $seasonal = $package['seasonal_price'] !== null ? (float) $package['seasonal_price'] : null;
    $discount = (float) ($package['discount_percent'] ?? 0);
    $active = $seasonal && $seasonal > 0 ? $seasonal : $base;
    return max(0, $active - ($active * ($discount / 100)));
}

function add_notification(PDO $pdo, array $booking, string $subject, string $message, string $channel = 'email'): void
{
    $stmt = $pdo->prepare('
        INSERT INTO notifications (booking_id, user_id, channel, recipient, subject, message, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ');
    $stmt->execute([
        (int) $booking['id'],
        $booking['user_id'] ?? null,
        $channel,
        $channel === 'sms' ? $booking['customer_phone'] : $booking['customer_email'],
        $subject,
        $message,
        'sent',
    ]);

    $stmt = $pdo->prepare("UPDATE bookings SET notification_status = 'sent' WHERE id = ?");
    $stmt->execute([(int) $booking['id']]);
}

function refresh_low_seat_alert(PDO $pdo, int $packageId): void
{
    $stmt = $pdo->prepare('SELECT name, available_seats, low_seat_threshold FROM packages WHERE id = ?');
    $stmt->execute([$packageId]);
    $package = $stmt->fetch();
    if (!$package) {
        return;
    }

    if ((int) $package['available_seats'] <= (int) $package['low_seat_threshold']) {
        $stmt = $pdo->prepare("
            SELECT id FROM package_alerts
            WHERE package_id = ? AND alert_type = 'low_seats' AND status = 'open'
            LIMIT 1
        ");
        $stmt->execute([$packageId]);
        if (!$stmt->fetch()) {
            $stmt = $pdo->prepare('INSERT INTO package_alerts (package_id, alert_type, severity, message) VALUES (?, ?, ?, ?)');
            $stmt->execute([
                $packageId,
                'low_seats',
                (int) $package['available_seats'] === 0 ? 'critical' : 'warning',
                $package['name'] . ' has only ' . $package['available_seats'] . ' seats available.',
            ]);
        }
        return;
    }

    $stmt = $pdo->prepare("UPDATE package_alerts SET status = 'resolved', resolved_at = NOW() WHERE package_id = ? AND alert_type = 'low_seats' AND status = 'open'");
    $stmt->execute([$packageId]);
}

$method = $_SERVER['REQUEST_METHOD'];
$data = request_data();

try {
    $pdo = db();

    if ($method === 'GET') {
        require_role(['admin', 'staff']);

        if (($_GET['notifications'] ?? '') === '1') {
            $rows = $pdo->query('
                SELECT n.*, b.customer_name, b.status AS booking_status
                FROM notifications n
                LEFT JOIN bookings b ON b.id = n.booking_id
                ORDER BY n.created_at DESC
                LIMIT 100
            ')->fetchAll();
            json_response(['success' => true, 'notifications' => $rows]);
        }

        $rows = $pdo->query("
            SELECT b.*, p.name AS package_name, p.destination
            FROM bookings b
            INNER JOIN packages p ON p.id = b.package_id
            ORDER BY b.created_at DESC
        ")->fetchAll();
        json_response(['success' => true, 'bookings' => array_map('booking_payload', $rows)]);
    }

    if ($method === 'POST') {
        $packageId = (int) ($data['package_id'] ?? $data['packageId'] ?? 0);
        $travelDate = clean_string($data['travel_date'] ?? $data['travelDate'] ?? '');
        $travelers = max(1, (int) ($data['travelers'] ?? 1));
        $customerName = clean_string($data['customer_name'] ?? $data['customerName'] ?? '');
        $customerEmail = strtolower(clean_string($data['customer_email'] ?? $data['customerEmail'] ?? ''));
        $customerPhone = clean_string($data['customer_phone'] ?? $data['customerPhone'] ?? '');
        $paymentReference = nullable_string($data['payment_reference'] ?? $data['paymentReference'] ?? '');
        $user = current_user();

        if ($user && $customerName === '') {
            $customerName = $user['name'];
        }
        if ($user && $customerEmail === '') {
            $customerEmail = $user['email'];
        }
        if ($user && $customerPhone === '') {
            $customerPhone = (string) $user['phone'];
        }

        if ($packageId <= 0 || $travelDate === '' || $customerName === '' || $customerEmail === '' || $customerPhone === '') {
            json_response(['success' => false, 'message' => 'Please complete package, date, traveler, name, email, and phone details.'], 422);
        }

        if (!filter_var($customerEmail, FILTER_VALIDATE_EMAIL)) {
            json_response(['success' => false, 'message' => 'Please enter a valid email address.'], 422);
        }

        $stmt = $pdo->prepare("SELECT * FROM packages WHERE id = ? AND status = 'active'");
        $stmt->execute([$packageId]);
        $package = $stmt->fetch();
        if (!$package) {
            json_response(['success' => false, 'message' => 'Selected package is not available.'], 404);
        }

        if ((int) $package['available_seats'] < $travelers) {
            json_response(['success' => false, 'message' => 'Only ' . $package['available_seats'] . ' seats are available for this package.'], 409);
        }

        $totalAmount = effective_package_price($package) * $travelers;
        $stmt = $pdo->prepare('
            INSERT INTO bookings
                (user_id, package_id, customer_name, customer_email, customer_phone, travel_date, travelers, total_amount, payment_reference)
            VALUES
                (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ');
        $stmt->execute([$user['id'] ?? null, $packageId, $customerName, $customerEmail, $customerPhone, $travelDate, $travelers, $totalAmount, $paymentReference]);
        $id = (int) $pdo->lastInsertId();
        log_activity('create_booking', 'booking', $id, ['package_id' => $packageId, 'travelers' => $travelers]);

        json_response(['success' => true, 'message' => 'Booking submitted. Staff will verify payment and availability soon.', 'id' => $id, 'total' => $totalAmount]);
    }

    if ($method === 'PATCH' || $method === 'PUT') {
        $user = require_role(['admin', 'staff']);
        $id = (int) ($data['id'] ?? $_GET['id'] ?? 0);
        $status = clean_string($data['status'] ?? '');
        $paymentStatus = clean_string($data['payment_status'] ?? $data['paymentStatus'] ?? '');
        $paymentReference = nullable_string($data['payment_reference'] ?? $data['paymentReference'] ?? '');
        $note = nullable_string($data['staff_note'] ?? $data['staffNote'] ?? '');
        $notify = (bool) ($data['notify'] ?? false);
        $allowed = ['pending', 'verified', 'confirmed', 'completed', 'cancelled', 'rejected'];
        $paymentAllowed = ['', 'pending', 'verified', 'failed', 'refunded'];

        if ($id <= 0 || ($status !== '' && !in_array($status, $allowed, true)) || !in_array($paymentStatus, $paymentAllowed, true)) {
            json_response(['success' => false, 'message' => 'Valid booking id, status, and payment status are required.'], 422);
        }

        $stmt = $pdo->prepare('
            SELECT b.*, p.name AS package_name, p.available_seats
            FROM bookings b
            INNER JOIN packages p ON p.id = b.package_id
            WHERE b.id = ?
            FOR UPDATE
        ');

        $pdo->beginTransaction();
        $stmt->execute([$id]);
        $booking = $stmt->fetch();
        if (!$booking) {
            $pdo->rollBack();
            json_response(['success' => false, 'message' => 'Booking not found.'], 404);
        }

        $newStatus = $status !== '' ? $status : $booking['status'];
        $newPaymentStatus = $paymentStatus !== '' ? $paymentStatus : $booking['payment_status'];

        if ($newStatus === 'verified' && $newPaymentStatus !== 'verified') {
            $newPaymentStatus = 'verified';
        }

        if ($newStatus === 'confirmed') {
            if ($newPaymentStatus !== 'verified') {
                $pdo->rollBack();
                json_response(['success' => false, 'message' => 'Payment must be verified before confirming a booking.'], 422);
            }

            if ((int) $booking['seats_deducted'] === 0) {
                if ((int) $booking['available_seats'] < (int) $booking['travelers']) {
                    $pdo->rollBack();
                    json_response(['success' => false, 'message' => 'Not enough seats available to confirm this booking.'], 409);
                }

                $stmt = $pdo->prepare('UPDATE packages SET available_seats = available_seats - ? WHERE id = ?');
                $stmt->execute([(int) $booking['travelers'], (int) $booking['package_id']]);
                $booking['seats_deducted'] = 1;
            }
        }

        if (in_array($newStatus, ['cancelled', 'rejected'], true) && (int) $booking['seats_deducted'] === 1) {
            $stmt = $pdo->prepare('UPDATE packages SET available_seats = LEAST(total_seats, available_seats + ?) WHERE id = ?');
            $stmt->execute([(int) $booking['travelers'], (int) $booking['package_id']]);
            $booking['seats_deducted'] = 0;
        }

        $stmt = $pdo->prepare('
            UPDATE bookings
            SET status = ?, payment_status = ?, payment_reference = COALESCE(?, payment_reference), staff_note = ?,
                seats_deducted = ?, verified_by = IF(? IN ("verified","confirmed"), ?, verified_by),
                verified_at = IF(? IN ("verified","confirmed"), COALESCE(verified_at, NOW()), verified_at),
                confirmed_at = IF(? = "confirmed", COALESCE(confirmed_at, NOW()), confirmed_at)
            WHERE id = ?
        ');
        $stmt->execute([
            $newStatus,
            $newPaymentStatus,
            $paymentReference,
            $note,
            (int) $booking['seats_deducted'],
            $newStatus,
            (int) $user['id'],
            $newStatus,
            $newStatus,
            $id,
        ]);

        $stmt = $pdo->prepare('SELECT * FROM bookings WHERE id = ?');
        $stmt->execute([$id]);
        $updatedBooking = $stmt->fetch();

        if ($notify) {
            add_notification(
                $pdo,
                $updatedBooking,
                'GlobeTrek booking update',
                'Your booking #' . $id . ' is now ' . strtoupper($newStatus) . '. Payment status: ' . strtoupper($newPaymentStatus) . '.',
                'email'
            );
        }

        $pdo->commit();
        refresh_low_seat_alert($pdo, (int) $booking['package_id']);
        log_activity('update_booking', 'booking', $id, ['status' => $newStatus, 'payment_status' => $newPaymentStatus]);

        json_response(['success' => true, 'message' => 'Booking updated successfully.']);
    }

    if ($method === 'DELETE') {
        require_role(['admin']);
        $id = (int) ($_GET['id'] ?? $data['id'] ?? 0);
        if ($id <= 0) {
            json_response(['success' => false, 'message' => 'Booking id is required.'], 422);
        }
        $stmt = $pdo->prepare('DELETE FROM bookings WHERE id = ?');
        $stmt->execute([$id]);
        log_activity('delete_booking', 'booking', $id);
        json_response(['success' => true, 'message' => 'Booking deleted.']);
    }

    json_response(['success' => false, 'message' => 'Invalid request method.'], 405);
} catch (Throwable $error) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}

