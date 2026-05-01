<?php
declare(strict_types=1);

require_once __DIR__ . '/config/database.php';

$server = db(false);
$server->exec('CREATE DATABASE IF NOT EXISTS `' . DB_NAME . '` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');

$pdo = db(true);

$pdo->exec('SET FOREIGN_KEY_CHECKS = 0');

$pdo->exec("
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    phone VARCHAR(30) DEFAULT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin','staff','customer') NOT NULL DEFAULT 'customer',
    status ENUM('active','blocked') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

function columnExists(PDO $pdo, string $table, string $column): bool
{
    $stmt = $pdo->prepare("
        SELECT COUNT(*)
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = ?
          AND TABLE_NAME = ?
          AND COLUMN_NAME = ?
    ");
    $stmt->execute([DB_NAME, $table, $column]);
    return (int) $stmt->fetchColumn() > 0;
}

function addColumnIfMissing(PDO $pdo, string $table, string $column, string $definition): void
{
    if (!columnExists($pdo, $table, $column)) {
        $pdo->exec("ALTER TABLE `$table` ADD COLUMN `$column` $definition");
    }
}

addColumnIfMissing($pdo, 'users', 'first_name', 'VARCHAR(100) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'users', 'last_name', 'VARCHAR(100) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'users', 'email', 'VARCHAR(180) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'users', 'phone', 'VARCHAR(30) DEFAULT NULL');
addColumnIfMissing($pdo, 'users', 'password_hash', 'VARCHAR(255) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'users', 'role', "ENUM('admin','staff','customer') NOT NULL DEFAULT 'customer'");
addColumnIfMissing($pdo, 'users', 'staff_role', "VARCHAR(80) DEFAULT NULL");
addColumnIfMissing($pdo, 'users', 'permissions', 'JSON DEFAULT NULL');
addColumnIfMissing($pdo, 'users', 'status', "ENUM('active','blocked') NOT NULL DEFAULT 'active'");
addColumnIfMissing($pdo, 'users', 'last_login', 'DATETIME DEFAULT NULL');
addColumnIfMissing($pdo, 'users', 'created_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP');

$pdo->exec("
CREATE TABLE IF NOT EXISTS packages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(180) NOT NULL,
    destination VARCHAR(120) NOT NULL,
    duration VARCHAR(80) NOT NULL,
    days INT NOT NULL DEFAULT 1,
    price DECIMAL(12,2) NOT NULL DEFAULT 0,
    type VARCHAR(80) NOT NULL,
    short_description TEXT,
    full_description TEXT,
    image TEXT,
    itinerary JSON DEFAULT NULL,
    included JSON DEFAULT NULL,
    excluded JSON DEFAULT NULL,
    highlights JSON DEFAULT NULL,
    discounts VARCHAR(255) DEFAULT NULL,
    offer VARCHAR(255) DEFAULT NULL,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

addColumnIfMissing($pdo, 'packages', 'name', 'VARCHAR(180) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'packages', 'destination', 'VARCHAR(120) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'packages', 'duration', 'VARCHAR(80) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'packages', 'days', 'INT NOT NULL DEFAULT 1');
addColumnIfMissing($pdo, 'packages', 'price', 'DECIMAL(12,2) NOT NULL DEFAULT 0');
addColumnIfMissing($pdo, 'packages', 'base_price', 'DECIMAL(12,2) NOT NULL DEFAULT 0');
addColumnIfMissing($pdo, 'packages', 'seasonal_price', 'DECIMAL(12,2) DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'discount_percent', 'DECIMAL(5,2) NOT NULL DEFAULT 0');
addColumnIfMissing($pdo, 'packages', 'type', 'VARCHAR(80) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'packages', 'short_description', 'TEXT');
addColumnIfMissing($pdo, 'packages', 'full_description', 'TEXT');
addColumnIfMissing($pdo, 'packages', 'image', 'TEXT');
addColumnIfMissing($pdo, 'packages', 'media', 'JSON DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'itinerary', 'JSON DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'included', 'JSON DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'excluded', 'JSON DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'highlights', 'JSON DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'activities', 'JSON DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'discounts', 'VARCHAR(255) DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'offer', 'VARCHAR(255) DEFAULT NULL');
addColumnIfMissing($pdo, 'packages', 'total_seats', 'INT NOT NULL DEFAULT 20');
addColumnIfMissing($pdo, 'packages', 'available_seats', 'INT NOT NULL DEFAULT 20');
addColumnIfMissing($pdo, 'packages', 'low_seat_threshold', 'INT NOT NULL DEFAULT 5');
addColumnIfMissing($pdo, 'packages', 'current_version', 'INT NOT NULL DEFAULT 1');
addColumnIfMissing($pdo, 'packages', 'status', "ENUM('active','inactive') NOT NULL DEFAULT 'active'");
addColumnIfMissing($pdo, 'packages', 'created_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP');
addColumnIfMissing($pdo, 'packages', 'updated_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP');
$pdo->exec("UPDATE packages SET base_price = price WHERE base_price = 0");

$pdo->exec("
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    package_id INT NOT NULL,
    customer_name VARCHAR(180) NOT NULL,
    customer_email VARCHAR(180) NOT NULL,
    customer_phone VARCHAR(30) NOT NULL,
    travel_date DATE NOT NULL,
    travelers INT NOT NULL DEFAULT 1,
    total_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
    status ENUM('pending','confirmed','rejected','completed','cancelled') NOT NULL DEFAULT 'pending',
    staff_note TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_bookings_package FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

addColumnIfMissing($pdo, 'bookings', 'user_id', 'INT DEFAULT NULL');
addColumnIfMissing($pdo, 'bookings', 'package_id', 'INT NOT NULL DEFAULT 1');
addColumnIfMissing($pdo, 'bookings', 'customer_name', 'VARCHAR(180) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'bookings', 'customer_email', 'VARCHAR(180) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'bookings', 'customer_phone', 'VARCHAR(30) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'bookings', 'travel_date', 'DATE NULL');
addColumnIfMissing($pdo, 'bookings', 'travelers', 'INT NOT NULL DEFAULT 1');
addColumnIfMissing($pdo, 'bookings', 'total_amount', 'DECIMAL(12,2) NOT NULL DEFAULT 0');
addColumnIfMissing($pdo, 'bookings', 'status', "ENUM('pending','confirmed','rejected','completed','cancelled') NOT NULL DEFAULT 'pending'");
try {
    $pdo->exec("ALTER TABLE bookings MODIFY COLUMN status ENUM('pending','verified','confirmed','completed','cancelled','rejected') NOT NULL DEFAULT 'pending'");
} catch (Throwable $error) {
}
addColumnIfMissing($pdo, 'bookings', 'payment_status', "ENUM('pending','verified','failed','refunded') NOT NULL DEFAULT 'pending'");
addColumnIfMissing($pdo, 'bookings', 'payment_reference', 'VARCHAR(180) DEFAULT NULL');
addColumnIfMissing($pdo, 'bookings', 'seats_deducted', 'TINYINT(1) NOT NULL DEFAULT 0');
addColumnIfMissing($pdo, 'bookings', 'verified_by', 'INT DEFAULT NULL');
addColumnIfMissing($pdo, 'bookings', 'verified_at', 'DATETIME DEFAULT NULL');
addColumnIfMissing($pdo, 'bookings', 'confirmed_at', 'DATETIME DEFAULT NULL');
addColumnIfMissing($pdo, 'bookings', 'notification_status', "ENUM('not_sent','sent','failed') NOT NULL DEFAULT 'not_sent'");
addColumnIfMissing($pdo, 'bookings', 'staff_note', 'TEXT DEFAULT NULL');
addColumnIfMissing($pdo, 'bookings', 'created_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP');
addColumnIfMissing($pdo, 'bookings', 'updated_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP');

$pdo->exec("
CREATE TABLE IF NOT EXISTS customer_queries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    full_name VARCHAR(180) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(30) DEFAULT NULL,
    subject VARCHAR(180) NOT NULL,
    message TEXT NOT NULL,
    reply TEXT DEFAULT NULL,
    status ENUM('new','replied','closed') NOT NULL DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    replied_at DATETIME DEFAULT NULL,
    CONSTRAINT fk_queries_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

addColumnIfMissing($pdo, 'customer_queries', 'user_id', 'INT DEFAULT NULL');
addColumnIfMissing($pdo, 'customer_queries', 'full_name', 'VARCHAR(180) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'customer_queries', 'email', 'VARCHAR(180) NOT NULL DEFAULT ""');
addColumnIfMissing($pdo, 'customer_queries', 'phone', 'VARCHAR(30) DEFAULT NULL');
addColumnIfMissing($pdo, 'customer_queries', 'subject', 'VARCHAR(180) NOT NULL DEFAULT "Travel inquiry"');
addColumnIfMissing($pdo, 'customer_queries', 'message', 'TEXT');
addColumnIfMissing($pdo, 'customer_queries', 'reply', 'TEXT DEFAULT NULL');
addColumnIfMissing($pdo, 'customer_queries', 'status', "ENUM('new','replied','closed') NOT NULL DEFAULT 'new'");
addColumnIfMissing($pdo, 'customer_queries', 'created_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP');
addColumnIfMissing($pdo, 'customer_queries', 'replied_at', 'DATETIME DEFAULT NULL');

$pdo->exec("
CREATE TABLE IF NOT EXISTS travel_coordination (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL UNIQUE,
    hotel_name VARCHAR(180) DEFAULT NULL,
    hotel_address TEXT DEFAULT NULL,
    transport_type VARCHAR(100) DEFAULT NULL,
    transport_details TEXT DEFAULT NULL,
    schedule_notes TEXT DEFAULT NULL,
    updated_by INT DEFAULT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_coordination_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    CONSTRAINT fk_coordination_user FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

addColumnIfMissing($pdo, 'travel_coordination', 'booking_id', 'INT NOT NULL DEFAULT 0');
addColumnIfMissing($pdo, 'travel_coordination', 'hotel_name', 'VARCHAR(180) DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'hotel_address', 'TEXT DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'transport_type', 'VARCHAR(100) DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'transport_details', 'TEXT DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'driver_name', 'VARCHAR(160) DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'vehicle_number', 'VARCHAR(80) DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'guide_name', 'VARCHAR(160) DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'guide_contact', 'VARCHAR(80) DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'schedule_notes', 'TEXT DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'final_itinerary', 'TEXT DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'emergency_contact', 'VARCHAR(160) DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'provider_status', "ENUM('draft','sent','confirmed','issue') NOT NULL DEFAULT 'draft'");
addColumnIfMissing($pdo, 'travel_coordination', 'confirmation_document', 'TEXT DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'updated_by', 'INT DEFAULT NULL');
addColumnIfMissing($pdo, 'travel_coordination', 'updated_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP');

$pdo->exec("
CREATE TABLE IF NOT EXISTS package_versions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    package_id INT NOT NULL,
    version_no INT NOT NULL,
    snapshot JSON NOT NULL,
    update_note VARCHAR(255) DEFAULT NULL,
    updated_by INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX (package_id),
    CONSTRAINT fk_versions_package FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
    CONSTRAINT fk_versions_user FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

$pdo->exec("
CREATE TABLE IF NOT EXISTS package_alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    package_id INT NOT NULL,
    alert_type VARCHAR(80) NOT NULL DEFAULT 'low_seats',
    severity ENUM('info','warning','critical') NOT NULL DEFAULT 'warning',
    message VARCHAR(255) NOT NULL,
    status ENUM('open','resolved') NOT NULL DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at DATETIME DEFAULT NULL,
    INDEX (package_id),
    CONSTRAINT fk_alerts_package FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

$pdo->exec("
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    action VARCHAR(120) NOT NULL,
    entity_type VARCHAR(80) NOT NULL,
    entity_id INT DEFAULT NULL,
    details JSON DEFAULT NULL,
    ip_address VARCHAR(64) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX (user_id),
    CONSTRAINT fk_activity_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

$pdo->exec("
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT DEFAULT NULL,
    user_id INT DEFAULT NULL,
    channel ENUM('email','sms','system') NOT NULL DEFAULT 'system',
    recipient VARCHAR(180) NOT NULL,
    subject VARCHAR(180) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('queued','sent','failed') NOT NULL DEFAULT 'sent',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notifications_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
    CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

$pdo->exec("
CREATE TABLE IF NOT EXISTS issue_escalations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT DEFAULT NULL,
    title VARCHAR(180) NOT NULL,
    description TEXT NOT NULL,
    priority ENUM('low','medium','high','urgent') NOT NULL DEFAULT 'medium',
    status ENUM('open','in_progress','resolved','closed') NOT NULL DEFAULT 'open',
    assigned_to INT DEFAULT NULL,
    created_by INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_issues_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
    CONSTRAINT fk_issues_assigned FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_issues_created FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

$pdo->exec('SET FOREIGN_KEY_CHECKS = 1');

function seedUser(PDO $pdo, string $firstName, string $lastName, string $email, string $phone, string $password, string $role, ?string $staffRole = null, array $permissions = []): void
{
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->execute([$email]);
    $existing = $stmt->fetch();
    if ($existing) {
        $stmt = $pdo->prepare('UPDATE users SET staff_role = ?, permissions = ? WHERE id = ?');
        $stmt->execute([$staffRole, json_encode($permissions), (int) $existing['id']]);
        return;
    }

    $stmt = $pdo->prepare('INSERT INTO users (first_name, last_name, email, phone, password_hash, role, staff_role, permissions) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([$firstName, $lastName, $email, $phone, password_hash($password, PASSWORD_DEFAULT), $role, $staffRole, json_encode($permissions)]);
}

seedUser($pdo, 'System', 'Admin', 'admin@gmail.com', '0750000001', 'admin123', 'admin', null, ['all']);
seedUser($pdo, 'Travel', 'Staff', 'staff@gmail.com', '0750000002', 'staff123', 'staff', 'Manager', ['packages', 'bookings', 'operations', 'queries']);
seedUser($pdo, 'Demo', 'Traveler', 'demo@gmail.com', '0750000003', 'travel123', 'customer');

function seedSriLankaPackages(PDO $pdo): void
{
    $packages = require __DIR__ . '/data/sri_lanka_packages.php';
    $pdo->exec("UPDATE packages SET status = 'inactive'");

    $find = $pdo->prepare('SELECT id FROM packages WHERE name = ? ORDER BY id ASC LIMIT 1');
    $insert = $pdo->prepare('
        INSERT INTO packages
            (name, destination, duration, days, price, base_price, seasonal_price, discount_percent, type, short_description, full_description, image, media, itinerary, included, excluded, highlights, activities, discounts, offer, total_seats, available_seats, low_seat_threshold, status)
        VALUES
            (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ');
    $update = $pdo->prepare('
        UPDATE packages
        SET destination = ?, duration = ?, days = ?, price = ?, base_price = ?, seasonal_price = ?, discount_percent = ?, type = ?,
            short_description = ?, full_description = ?, image = ?, media = ?, itinerary = ?, included = ?, excluded = ?,
            highlights = ?, activities = ?, discounts = ?, offer = ?, total_seats = ?, available_seats = ?, low_seat_threshold = ?, status = ?
        WHERE id = ?
    ');

    foreach ($packages as $package) {
        $price = (float) $package[4];
        $seasonalPrice = round($price * 1.12, 2);
        $values = [
            $package[1],
            $package[2],
            $package[3],
            $price,
            $price,
            $seasonalPrice,
            5,
            $package[5],
            $package[6],
            $package[7],
            $package[8],
            json_encode([$package[8]]),
            json_encode($package[9]),
            json_encode($package[10]),
            json_encode($package[11]),
            json_encode($package[12]),
            json_encode($package[12]),
            $package[13],
            $package[14],
            30,
            30,
            5,
            'active',
        ];

        $find->execute([$package[0]]);
        $existingId = $find->fetchColumn();

        if ($existingId) {
            $update->execute(array_merge($values, [(int) $existingId]));
            continue;
        }

        $insert->execute(array_merge([$package[0]], $values));
    }
}

seedSriLankaPackages($pdo);

$message = 'Setup complete. Database, tables, default users, and the 6 Sri Lanka packages are ready.';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GlobeTrek Setup</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4f7fb; color: #172033; }
        main { width: min(680px, calc(100% - 32px)); background: #fff; padding: 32px; border-radius: 10px; box-shadow: 0 20px 50px rgba(23, 32, 51, .12); }
        h1 { margin-top: 0; }
        code { background: #eef2f7; padding: 3px 6px; border-radius: 5px; }
        a { color: #0969da; font-weight: 700; }
        li { margin: 8px 0; }
    </style>
</head>
<body>
<main>
    <h1>GlobeTrek Adventures Setup</h1>
    <p><?php echo htmlspecialchars($message, ENT_QUOTES, 'UTF-8'); ?></p>
    <h2>Default login details</h2>
    <ul>
        <li>Admin: <code>admin@gmail.com</code> / <code>admin123</code></li>
        <li>Staff: <code>staff@gmail.com</code> / <code>staff123</code></li>
        <li>Customer: <code>demo@gmail.com</code> / <code>travel123</code></li>
    </ul>
    <p><a href="login.html">Go to login</a></p>
</main>
</body>
</html>
