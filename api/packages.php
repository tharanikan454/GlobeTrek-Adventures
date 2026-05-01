<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';

function package_payload(array $row): array
{
    $basePrice = (float) ($row['base_price'] ?: $row['price']);
    $seasonalPrice = $row['seasonal_price'] !== null ? (float) $row['seasonal_price'] : null;
    $discount = (float) ($row['discount_percent'] ?? 0);
    $activePrice = $seasonalPrice && $seasonalPrice > 0 ? $seasonalPrice : $basePrice;
    $finalPrice = max(0, $activePrice - ($activePrice * ($discount / 100)));

    return [
        'id' => (int) $row['id'],
        'name' => $row['name'],
        'destination' => $row['destination'],
        'duration' => $row['duration'],
        'days' => (int) $row['days'],
        'price' => (float) $row['price'],
        'base_price' => $basePrice,
        'seasonal_price' => $seasonalPrice,
        'discount_percent' => $discount,
        'final_price' => $finalPrice,
        'type' => $row['type'],
        'shortDescription' => $row['short_description'],
        'fullDescription' => $row['full_description'],
        'image' => $row['image'],
        'media' => decode_json_list($row['media'] ?? null),
        'itinerary' => decode_json_list($row['itinerary'] ?? null),
        'included' => decode_json_list($row['included'] ?? null),
        'excluded' => decode_json_list($row['excluded'] ?? null),
        'highlights' => decode_json_list($row['highlights'] ?? null),
        'activities' => decode_json_list($row['activities'] ?? null),
        'discounts' => $row['discounts'],
        'offer' => $row['offer'],
        'total_seats' => (int) ($row['total_seats'] ?? 0),
        'available_seats' => (int) ($row['available_seats'] ?? 0),
        'low_seat_threshold' => (int) ($row['low_seat_threshold'] ?? 0),
        'current_version' => (int) ($row['current_version'] ?? 1),
        'status' => $row['status'],
    ];
}

function uploaded_image_path(): ?string
{
    if (empty($_FILES['image_file']) || $_FILES['image_file']['error'] !== UPLOAD_ERR_OK) {
        return null;
    }

    $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
    $mime = mime_content_type($_FILES['image_file']['tmp_name']);
    if (!isset($allowed[$mime])) {
        json_response(['success' => false, 'message' => 'Only JPG, PNG, WEBP, and GIF images are allowed.'], 422);
    }

    $uploadDir = __DIR__ . '/../assets/uploads/packages';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0775, true);
    }

    $filename = 'package-' . date('YmdHis') . '-' . bin2hex(random_bytes(4)) . '.' . $allowed[$mime];
    $target = $uploadDir . '/' . $filename;
    if (!move_uploaded_file($_FILES['image_file']['tmp_name'], $target)) {
        json_response(['success' => false, 'message' => 'Unable to save uploaded image.'], 500);
    }

    return './assets/uploads/packages/' . $filename;
}

function normalize_package_data(array $data): array
{
    $uploadedImage = uploaded_image_path();
    $image = $uploadedImage ?: nullable_string($data['image'] ?? '');
    $basePrice = max(0, (float) ($data['base_price'] ?? $data['basePrice'] ?? $data['price'] ?? 0));
    $seasonalPriceValue = $data['seasonal_price'] ?? $data['seasonalPrice'] ?? null;
    $seasonalPrice = $seasonalPriceValue === null || $seasonalPriceValue === '' ? null : max(0, (float) $seasonalPriceValue);
    $discount = min(100, max(0, (float) ($data['discount_percent'] ?? $data['discountPercent'] ?? 0)));
    $activePrice = $seasonalPrice && $seasonalPrice > 0 ? $seasonalPrice : $basePrice;
    $finalPrice = max(0, $activePrice - ($activePrice * ($discount / 100)));
    $totalSeats = max(0, (int) ($data['total_seats'] ?? $data['totalSeats'] ?? 20));
    $availableSeats = max(0, (int) ($data['available_seats'] ?? $data['availableSeats'] ?? $totalSeats));
    $lowThreshold = max(0, (int) ($data['low_seat_threshold'] ?? $data['lowSeatThreshold'] ?? 5));

    if ($availableSeats > $totalSeats) {
        json_response(['success' => false, 'message' => 'Available seats cannot be greater than total seats.'], 422);
    }

    $media = $data['media'] ?? [];
    if ($image) {
        $media = is_array($media) ? $media : encode_list($media);
        $mediaList = is_array($media) ? $media : decode_json_list((string) $media);
        if (!in_array($image, $mediaList, true)) {
            $mediaList[] = $image;
        }
    } else {
        $mediaList = is_array($media) ? $media : decode_json_list((string) $media);
    }

    return [
        'name' => clean_string($data['name'] ?? ''),
        'destination' => clean_string($data['destination'] ?? ''),
        'duration' => clean_string($data['duration'] ?? ''),
        'days' => max(1, (int) ($data['days'] ?? 1)),
        'price' => $finalPrice,
        'base_price' => $basePrice,
        'seasonal_price' => $seasonalPrice,
        'discount_percent' => $discount,
        'type' => clean_string($data['type'] ?? ''),
        'short_description' => nullable_string($data['shortDescription'] ?? $data['short_description'] ?? ''),
        'full_description' => nullable_string($data['fullDescription'] ?? $data['full_description'] ?? ''),
        'image' => $image,
        'media' => json_encode(array_values(array_filter($mediaList))),
        'itinerary' => encode_list($data['itinerary'] ?? []),
        'included' => encode_list($data['included'] ?? []),
        'excluded' => encode_list($data['excluded'] ?? []),
        'highlights' => encode_list($data['highlights'] ?? []),
        'activities' => encode_list($data['activities'] ?? []),
        'discounts' => nullable_string($data['discounts'] ?? ''),
        'offer' => nullable_string($data['offer'] ?? ''),
        'total_seats' => $totalSeats,
        'available_seats' => $availableSeats,
        'low_seat_threshold' => $lowThreshold,
        'status' => clean_string($data['status'] ?? 'active') === 'inactive' ? 'inactive' : 'active',
        'update_note' => nullable_string($data['update_note'] ?? $data['updateNote'] ?? ''),
    ];
}

function validate_package(array $package): void
{
    if ($package['name'] === '' || $package['destination'] === '' || $package['duration'] === '' || $package['type'] === '') {
        json_response(['success' => false, 'message' => 'Package name, destination, duration, and type are required.'], 422);
    }

    if ($package['base_price'] <= 0) {
        json_response(['success' => false, 'message' => 'Base price must be greater than zero.'], 422);
    }

    if ($package['days'] <= 0 || $package['total_seats'] < 0 || $package['available_seats'] < 0) {
        json_response(['success' => false, 'message' => 'Please check days and seat values.'], 422);
    }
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
        $message = $package['name'] . ' has only ' . $package['available_seats'] . ' seats available.';
        $stmt = $pdo->prepare("
            SELECT id FROM package_alerts
            WHERE package_id = ? AND alert_type = 'low_seats' AND status = 'open'
            LIMIT 1
        ");
        $stmt->execute([$packageId]);
        if (!$stmt->fetch()) {
            $stmt = $pdo->prepare('INSERT INTO package_alerts (package_id, alert_type, severity, message) VALUES (?, ?, ?, ?)');
            $stmt->execute([$packageId, 'low_seats', (int) $package['available_seats'] === 0 ? 'critical' : 'warning', $message]);
        }
        return;
    }

    $stmt = $pdo->prepare("UPDATE package_alerts SET status = 'resolved', resolved_at = NOW() WHERE package_id = ? AND alert_type = 'low_seats' AND status = 'open'");
    $stmt->execute([$packageId]);
}

function snapshot_package(PDO $pdo, int $packageId, ?int $userId, ?string $note): void
{
    $stmt = $pdo->prepare('SELECT * FROM packages WHERE id = ?');
    $stmt->execute([$packageId]);
    $row = $stmt->fetch();
    if (!$row) {
        return;
    }

    $version = ((int) ($row['current_version'] ?? 1)) + 1;
    $stmt = $pdo->prepare('INSERT INTO package_versions (package_id, version_no, snapshot, update_note, updated_by) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$packageId, $version, json_encode($row), $note, $userId]);

    $stmt = $pdo->prepare('UPDATE packages SET current_version = ? WHERE id = ?');
    $stmt->execute([$version, $packageId]);
}

$method = $_SERVER['REQUEST_METHOD'];
$data = request_data();
if ($method === 'POST' && (!empty($data['_method']) || !empty($data['id']))) {
    $override = strtoupper(clean_string($data['_method'] ?? 'PUT'));
    if (in_array($override, ['PUT', 'PATCH'], true)) {
        $method = $override;
    }
}

try {
    $pdo = db();

    if ($method === 'GET') {
        if (($_GET['alerts'] ?? '') === '1') {
            require_role(['admin', 'staff']);
            $rows = $pdo->query("
                SELECT a.*, p.name AS package_name, p.destination
                FROM package_alerts a
                INNER JOIN packages p ON p.id = a.package_id
                ORDER BY a.status ASC, a.created_at DESC
            ")->fetchAll();
            json_response(['success' => true, 'alerts' => $rows]);
        }

        if (isset($_GET['versions'])) {
            require_role(['admin', 'staff']);
            $packageId = (int) $_GET['versions'];
            $stmt = $pdo->prepare('
                SELECT v.*, CONCAT(u.first_name, " ", u.last_name) AS updated_by_name
                FROM package_versions v
                LEFT JOIN users u ON u.id = v.updated_by
                WHERE v.package_id = ?
                ORDER BY v.version_no DESC
            ');
            $stmt->execute([$packageId]);
            json_response(['success' => true, 'versions' => $stmt->fetchAll()]);
        }

        $includeInactive = ($_GET['include_inactive'] ?? '') === '1';
        $sql = 'SELECT * FROM packages';
        if (!$includeInactive) {
            $sql .= " WHERE status = 'active'";
        }
        $sql .= ' ORDER BY id DESC';

        $rows = $pdo->query($sql)->fetchAll();
        json_response(['success' => true, 'packages' => array_map('package_payload', $rows)]);
    }

    if ($method === 'POST') {
        $user = require_role(['admin', 'staff']);
        $package = normalize_package_data($data);
        validate_package($package);

        $stmt = $pdo->prepare('
            INSERT INTO packages
                (name, destination, duration, days, price, base_price, seasonal_price, discount_percent, type, short_description, full_description,
                 image, media, itinerary, included, excluded, highlights, activities, discounts, offer, total_seats, available_seats, low_seat_threshold, status)
            VALUES
                (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ');
        $stmt->execute([
            $package['name'],
            $package['destination'],
            $package['duration'],
            $package['days'],
            $package['price'],
            $package['base_price'],
            $package['seasonal_price'],
            $package['discount_percent'],
            $package['type'],
            $package['short_description'],
            $package['full_description'],
            $package['image'],
            $package['media'],
            $package['itinerary'],
            $package['included'],
            $package['excluded'],
            $package['highlights'],
            $package['activities'],
            $package['discounts'],
            $package['offer'],
            $package['total_seats'],
            $package['available_seats'],
            $package['low_seat_threshold'],
            $package['status'],
        ]);
        $id = (int) $pdo->lastInsertId();
        refresh_low_seat_alert($pdo, $id);
        log_activity('create_package', 'package', $id, ['name' => $package['name']]);

        json_response(['success' => true, 'message' => 'Package added successfully.', 'id' => $id]);
    }

    if ($method === 'PUT' || $method === 'PATCH') {
        $user = require_role(['admin', 'staff']);
        $id = (int) ($data['id'] ?? $_GET['id'] ?? 0);
        if ($id <= 0) {
            json_response(['success' => false, 'message' => 'Package id is required.'], 422);
        }

        $existingStmt = $pdo->prepare('SELECT * FROM packages WHERE id = ?');
        $existingStmt->execute([$id]);
        if (!$existingStmt->fetch()) {
            json_response(['success' => false, 'message' => 'Package not found.'], 404);
        }

        snapshot_package($pdo, $id, (int) $user['id'], nullable_string($data['update_note'] ?? $data['updateNote'] ?? ''));
        $package = normalize_package_data($data);
        validate_package($package);

        $stmt = $pdo->prepare('
            UPDATE packages
            SET name = ?, destination = ?, duration = ?, days = ?, price = ?, base_price = ?, seasonal_price = ?, discount_percent = ?, type = ?,
                short_description = ?, full_description = ?, image = ?, media = ?, itinerary = ?, included = ?, excluded = ?, highlights = ?, activities = ?,
                discounts = ?, offer = ?, total_seats = ?, available_seats = ?, low_seat_threshold = ?, status = ?
            WHERE id = ?
        ');
        $stmt->execute([
            $package['name'],
            $package['destination'],
            $package['duration'],
            $package['days'],
            $package['price'],
            $package['base_price'],
            $package['seasonal_price'],
            $package['discount_percent'],
            $package['type'],
            $package['short_description'],
            $package['full_description'],
            $package['image'],
            $package['media'],
            $package['itinerary'],
            $package['included'],
            $package['excluded'],
            $package['highlights'],
            $package['activities'],
            $package['discounts'],
            $package['offer'],
            $package['total_seats'],
            $package['available_seats'],
            $package['low_seat_threshold'],
            $package['status'],
            $id,
        ]);

        refresh_low_seat_alert($pdo, $id);
        log_activity('update_package', 'package', $id, ['name' => $package['name']]);
        json_response(['success' => true, 'message' => 'Package updated successfully. Version history saved.']);
    }

    if ($method === 'DELETE') {
        $user = require_role(['admin', 'staff']);
        $id = (int) ($_GET['id'] ?? $data['id'] ?? 0);
        if ($id <= 0) {
            json_response(['success' => false, 'message' => 'Package id is required.'], 422);
        }

        snapshot_package($pdo, $id, (int) $user['id'], 'Deleted package');
        $stmt = $pdo->prepare('DELETE FROM packages WHERE id = ?');
        $stmt->execute([$id]);
        log_activity('delete_package', 'package', $id);
        json_response(['success' => true, 'message' => 'Package deleted successfully.']);
    }

    json_response(['success' => false, 'message' => 'Invalid request method.'], 405);
} catch (Throwable $error) {
    json_response(['success' => false, 'message' => 'Server error: ' . $error->getMessage()], 500);
}
