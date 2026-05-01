<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

$method = $_SERVER['REQUEST_METHOD'];
$data = request_data();

function coordination_document(array $row): string
{
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Travel Confirmation</title>' .
        '<style>body{font-family:Arial,sans-serif;padding:28px;color:#172033}h1{color:#0f766e}.box{border:1px solid #d8dee9;padding:16px;margin:14px 0;border-radius:8px}</style>' .
        '</head><body><h1>GlobeTrek Adventures Travel Confirmation</h1>' .
        '<div class="box"><strong>Booking:</strong> #' . htmlspecialchars((string) $row['booking_id']) . '<br>' .
        '<strong>Customer:</strong> ' . htmlspecialchars($row['customer_name']) . '<br>' .
        '<strong>Package:</strong> ' . htmlspecialchars($row['package_name']) . '<br>' .
        '<strong>Travel Date:</strong> ' . htmlspecialchars($row['travel_date']) . '</div>' .
        '<div class="box"><strong>Hotel:</strong><br>' . nl2br(htmlspecialchars(($row['hotel_name'] ?? '') . "\n" . ($row['hotel_address'] ?? ''))) . '</div>' .
        '<div class="box"><strong>Transport:</strong><br>' . nl2br(htmlspecialchars(($row['transport_type'] ?? '') . "\n" . ($row['transport_details'] ?? '') . "\nDriver: " . ($row['driver_name'] ?? '') . "\nVehicle: " . ($row['vehicle_number'] ?? ''))) . '</div>' .
        '<div class="box"><strong>Guide:</strong><br>' . htmlspecialchars(($row['guide_name'] ?? '') . ' ' . ($row['guide_contact'] ?? '')) . '</div>' .
        '<div class="box"><strong>Final Itinerary:</strong><br>' . nl2br(htmlspecialchars($row['final_itinerary'] ?? $row['schedule_notes'] ?? '')) . '</div>' .
        '<div class="box"><strong>Emergency Contact:</strong><br>' . htmlspecialchars($row['emergency_contact'] ?? '0754543150') . '</div>' .
        '</body></html>';
}

try {
    $user = require_role(['admin', 'staff']);
    $pdo = db();

    if ($method === 'GET') {
        if (isset($_GET['document'])) {
            $bookingId = (int) $_GET['document'];
            $stmt = $pdo->prepare("
                SELECT
                    b.id AS booking_id,
                    b.customer_name,
                    b.customer_email,
                    b.customer_phone,
                    b.travel_date,
                    b.status AS booking_status,
                    p.name AS package_name,
                    tc.*
                FROM bookings b
                INNER JOIN packages p ON p.id = b.package_id
                LEFT JOIN travel_coordination tc ON tc.booking_id = b.id
                WHERE b.id = ?
            ");
            $stmt->execute([$bookingId]);
            $row = $stmt->fetch();
            if (!$row) {
                http_response_code(404);
                echo 'Booking not found.';
                exit;
            }

            header('Content-Type: text/html');
            header('Content-Disposition: attachment; filename="travel-confirmation-' . $bookingId . '.html"');
            echo coordination_document($row);
            exit;
        }

        if (($_GET['issues'] ?? '') === '1') {
            $rows = $pdo->query("
                SELECT i.*, b.customer_name, p.name AS package_name, CONCAT(u.first_name, ' ', u.last_name) AS assigned_name
                FROM issue_escalations i
                LEFT JOIN bookings b ON b.id = i.booking_id
                LEFT JOIN packages p ON p.id = b.package_id
                LEFT JOIN users u ON u.id = i.assigned_to
                ORDER BY FIELD(i.status, 'open','in_progress','resolved','closed'), i.created_at DESC
            ")->fetchAll();
            json_response(['success' => true, 'issues' => $rows]);
        }

        $rows = $pdo->query("
            SELECT
                b.id AS booking_id,
                b.customer_name,
                b.customer_email,
                b.customer_phone,
                b.travel_date,
                b.status AS booking_status,
                p.name AS package_name,
                tc.hotel_name,
                tc.hotel_address,
                tc.transport_type,
                tc.transport_details,
                tc.driver_name,
                tc.vehicle_number,
                tc.guide_name,
                tc.guide_contact,
                tc.schedule_notes,
                tc.final_itinerary,
                tc.emergency_contact,
                tc.provider_status,
                tc.confirmation_document,
                tc.updated_at
            FROM bookings b
            INNER JOIN packages p ON p.id = b.package_id
            LEFT JOIN travel_coordination tc ON tc.booking_id = b.id
            ORDER BY b.travel_date DESC, b.id DESC
        ")->fetchAll();

        json_response(['success' => true, 'coordination' => $rows]);
    }

    if ($method === 'POST' || $method === 'PATCH' || $method === 'PUT') {
        if (($data['action'] ?? '') === 'issue') {
            $bookingId = (int) ($data['booking_id'] ?? $data['bookingId'] ?? 0);
            $title = clean_string($data['title'] ?? '');
            $description = clean_string($data['description'] ?? '');
            $priority = clean_string($data['priority'] ?? 'medium');
            $status = clean_string($data['status'] ?? 'open');
            $allowedPriority = ['low', 'medium', 'high', 'urgent'];
            $allowedStatus = ['open', 'in_progress', 'resolved', 'closed'];

            if ($title === '' || $description === '' || !in_array($priority, $allowedPriority, true) || !in_array($status, $allowedStatus, true)) {
                json_response(['success' => false, 'message' => 'Issue title, description, priority, and status are required.'], 422);
            }

            $stmt = $pdo->prepare('
                INSERT INTO issue_escalations (booking_id, title, description, priority, status, assigned_to, created_by)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ');
            $stmt->execute([
                $bookingId > 0 ? $bookingId : null,
                $title,
                $description,
                $priority,
                $status,
                (int) ($data['assigned_to'] ?? $data['assignedTo'] ?? 0) ?: null,
                (int) $user['id'],
            ]);
            $id = (int) $pdo->lastInsertId();
            log_activity('create_issue', 'issue', $id, ['priority' => $priority]);
            json_response(['success' => true, 'message' => 'Issue escalation created.']);
        }

        if (($data['action'] ?? '') === 'update_issue') {
            $id = (int) ($data['id'] ?? 0);
            $status = clean_string($data['status'] ?? 'open');
            $allowedStatus = ['open', 'in_progress', 'resolved', 'closed'];
            if ($id <= 0 || !in_array($status, $allowedStatus, true)) {
                json_response(['success' => false, 'message' => 'Valid issue id and status are required.'], 422);
            }
            $stmt = $pdo->prepare('UPDATE issue_escalations SET status = ? WHERE id = ?');
            $stmt->execute([$status, $id]);
            log_activity('update_issue', 'issue', $id, ['status' => $status]);
            json_response(['success' => true, 'message' => 'Issue updated.']);
        }

        $bookingId = (int) ($data['booking_id'] ?? $data['bookingId'] ?? 0);
        if ($bookingId <= 0) {
            json_response(['success' => false, 'message' => 'Booking id is required.'], 422);
        }

        $stmt = $pdo->prepare('SELECT id FROM bookings WHERE id = ?');
        $stmt->execute([$bookingId]);
        if (!$stmt->fetch()) {
            json_response(['success' => false, 'message' => 'Booking not found.'], 404);
        }

        $documentUrl = './api/travel.php?document=' . $bookingId;
        $stmt = $pdo->prepare('
            INSERT INTO travel_coordination
                (booking_id, hotel_name, hotel_address, transport_type, transport_details, driver_name, vehicle_number,
                 guide_name, guide_contact, schedule_notes, final_itinerary, emergency_contact, provider_status, confirmation_document, updated_by)
            VALUES
                (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                hotel_name = VALUES(hotel_name),
                hotel_address = VALUES(hotel_address),
                transport_type = VALUES(transport_type),
                transport_details = VALUES(transport_details),
                driver_name = VALUES(driver_name),
                vehicle_number = VALUES(vehicle_number),
                guide_name = VALUES(guide_name),
                guide_contact = VALUES(guide_contact),
                schedule_notes = VALUES(schedule_notes),
                final_itinerary = VALUES(final_itinerary),
                emergency_contact = VALUES(emergency_contact),
                provider_status = VALUES(provider_status),
                confirmation_document = VALUES(confirmation_document),
                updated_by = VALUES(updated_by)
        ');
        $stmt->execute([
            $bookingId,
            nullable_string($data['hotel_name'] ?? $data['hotelName'] ?? ''),
            nullable_string($data['hotel_address'] ?? $data['hotelAddress'] ?? ''),
            nullable_string($data['transport_type'] ?? $data['transportType'] ?? ''),
            nullable_string($data['transport_details'] ?? $data['transportDetails'] ?? ''),
            nullable_string($data['driver_name'] ?? $data['driverName'] ?? ''),
            nullable_string($data['vehicle_number'] ?? $data['vehicleNumber'] ?? ''),
            nullable_string($data['guide_name'] ?? $data['guideName'] ?? ''),
            nullable_string($data['guide_contact'] ?? $data['guideContact'] ?? ''),
            nullable_string($data['schedule_notes'] ?? $data['scheduleNotes'] ?? ''),
            nullable_string($data['final_itinerary'] ?? $data['finalItinerary'] ?? ''),
            nullable_string($data['emergency_contact'] ?? $data['emergencyContact'] ?? '0754543150'),
            in_array(clean_string($data['provider_status'] ?? $data['providerStatus'] ?? 'draft'), ['draft', 'sent', 'confirmed', 'issue'], true)
                ? clean_string($data['provider_status'] ?? $data['providerStatus'] ?? 'draft')
                : 'draft',
            $documentUrl,
            $user['id'],
        ]);

        if (!empty($data['notify'])) {
            $stmt = $pdo->prepare('SELECT * FROM bookings WHERE id = ?');
            $stmt->execute([$bookingId]);
            $booking = $stmt->fetch();
            if ($booking) {
                $stmt = $pdo->prepare('
                    INSERT INTO notifications (booking_id, user_id, channel, recipient, subject, message, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                ');
                $stmt->execute([
                    $bookingId,
                    $booking['user_id'] ?? null,
                    'email',
                    $booking['customer_email'],
                    'Your GlobeTrek travel details are ready',
                    'Your hotel, transport, guide, itinerary, and emergency contact details have been updated.',
                    'sent',
                ]);
            }
        }

        log_activity('update_coordination', 'booking', $bookingId);
        json_response(['success' => true, 'message' => 'Travel coordination updated. Confirmation document is ready.']);
    }

    json_response(['success' => false, 'message' => 'Invalid request method.'], 405);
} catch (Throwable $error) {
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}

