<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';
$user = page_require_role(['staff', 'admin']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Staff Dashboard | GlobeTrek Adventures</title>
    <link rel="stylesheet" href="../assets/CSS/dashboard.css">
</head>
<body data-role="staff">
    <aside class="sidebar">
        <a class="brand" href="../index.html">GlobeTrek</a>
        <button class="nav-btn active" data-panel="dashboardPanel">Dashboard</button>
        <button class="nav-btn" data-panel="packagesPanel">Manage Packages</button>
        <button class="nav-btn" data-panel="bookingsPanel">Manage Bookings</button>
        <button class="nav-btn" data-panel="queriesPanel">Customer Queries</button>
        <button class="nav-btn" data-panel="travelPanel">Travel Coordination</button>
        <button class="logout-btn" id="logoutBtn">Logout</button>
    </aside>

    <main class="dashboard-shell">
        <header class="dashboard-header">
            <div>
                <p class="eyebrow">Staff workspace</p>
                <h1>Welcome, <?php echo htmlspecialchars($user['name'], ENT_QUOTES, 'UTF-8'); ?></h1>
            </div>
            <a class="site-link" href="../index.html">View Website</a>
        </header>

        <p class="notice" id="dashboardNotice"></p>

        <section class="panel active" id="dashboardPanel">
            <div class="card-grid" id="summaryCards"></div>
            <section class="table-card">
                <div class="section-title">
                    <h2>Recent Bookings</h2>
                    <span>Total bookings and latest customer activity</span>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Customer</th>
                                <th>Package</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody id="recentBookingsTable"></tbody>
                    </table>
                </div>
            </section>
        </section>

        <?php include __DIR__ . '/../partials/dashboard-panels.php'; ?>
    </main>

    <script src="../assets/JS/dashboard.js"></script>
</body>
</html>

