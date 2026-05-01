<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/session.php';
$user = page_require_role(['admin']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard | GlobeTrek Adventures</title>
    <link rel="stylesheet" href="../assets/CSS/dashboard.css">
</head>
<body data-role="admin">
    <aside class="sidebar">
        <a class="brand" href="../index.html">GlobeTrek</a>
        <button class="nav-btn active" data-panel="dashboardPanel">Dashboard</button>
        <button class="nav-btn" data-panel="staffPanel">Manage Staff</button>
        <button class="nav-btn" data-panel="usersPanel">Manage Users</button>
        <button class="nav-btn" data-panel="packagesPanel">Manage Packages</button>
        <button class="nav-btn" data-panel="bookingsPanel">Manage Bookings</button>
        <button class="nav-btn" data-panel="queriesPanel">Customer Queries</button>
        <button class="nav-btn" data-panel="travelPanel">Travel Coordination</button>
        <button class="nav-btn" data-panel="reportsPanel">Reports</button>
        <button class="nav-btn" data-panel="systemPanel">System Control</button>
        <button class="logout-btn" id="logoutBtn">Logout</button>
    </aside>

    <main class="dashboard-shell">
        <header class="dashboard-header">
            <div>
                <p class="eyebrow">Admin control center</p>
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
                    <span>Latest customer reservations</span>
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

        <section class="panel" id="staffPanel">
            <section class="form-card">
                <div class="section-title">
                    <h2>Add Staff</h2>
                    <span>Create staff accounts, assign roles, and define permissions</span>
                </div>
                <form class="form-grid" id="staffForm">
                    <input name="firstName" placeholder="First name" required>
                    <input name="lastName" placeholder="Last name" required>
                    <input name="email" type="email" placeholder="Email" required>
                    <input name="phone" placeholder="Phone">
                    <input name="password" type="password" placeholder="Password" required>
                    <select name="staff_role">
                        <option value="Manager">Manager</option>
                        <option value="Support Staff">Support Staff</option>
                        <option value="Operations Staff">Operations Staff</option>
                    </select>
                    <label class="checkbox-line"><input type="checkbox" name="permissions" value="packages" checked> Packages</label>
                    <label class="checkbox-line"><input type="checkbox" name="permissions" value="bookings" checked> Bookings</label>
                    <label class="checkbox-line"><input type="checkbox" name="permissions" value="operations" checked> Operations</label>
                    <label class="checkbox-line"><input type="checkbox" name="permissions" value="queries" checked> Queries</label>
                    <input type="hidden" name="role" value="staff">
                    <button type="submit">Add Staff</button>
                </form>
            </section>
            <section class="table-card">
                <div class="section-title">
                    <h2>Staff Accounts</h2>
                    <span>Remove or block staff access</span>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Permissions</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody id="staffTable"></tbody>
                    </table>
                </div>
            </section>
        </section>

        <section class="panel" id="usersPanel">
            <section class="table-card">
                <div class="section-title">
                    <h2>Customer Users</h2>
                    <span>View, block, or delete customer accounts</span>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody id="usersTable"></tbody>
                    </table>
                </div>
            </section>
        </section>

        <?php include __DIR__ . '/../partials/dashboard-panels.php'; ?>

        <section class="panel" id="reportsPanel">
            <section class="form-card">
                <div class="section-title">
                    <h2>Business Intelligence</h2>
                    <span>Real-time visual analytics and report export</span>
                </div>
                <div class="chart-grid">
                    <div class="chart-card">
                        <h3>Revenue by Destination</h3>
                        <div id="destinationChart"></div>
                    </div>
                    <div class="chart-card">
                        <h3>Monthly Sales</h3>
                        <div id="monthlyChart"></div>
                    </div>
                </div>
                <div class="action-row">
                    <a class="table-action" href="../api/reports.php?export=csv">Export Excel/CSV</a>
                    <a class="table-action secondary" href="../api/backup.php">Download Backup</a>
                </div>
            </section>

            <section class="table-card">
                <div class="section-title">
                    <h2>Popular Packages</h2>
                    <span>Booking count and revenue by package</span>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Package</th>
                                <th>Destination</th>
                                <th>Bookings</th>
                                <th>Revenue</th>
                            </tr>
                        </thead>
                        <tbody id="popularTable"></tbody>
                    </table>
                </div>
            </section>

            <section class="table-card">
                <div class="section-title">
                    <h2>Sales Reports</h2>
                    <span>Totals grouped by booking status</span>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Status</th>
                                <th>Bookings</th>
                                <th>Total Amount</th>
                            </tr>
                        </thead>
                        <tbody id="salesTable"></tbody>
                    </table>
                </div>
            </section>

            <section class="table-card">
                <div class="section-title">
                    <h2>Customer Behavior</h2>
                    <span>Top repeat customers and spending</span>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Email</th>
                                <th>Bookings</th>
                                <th>Total Spend</th>
                            </tr>
                        </thead>
                        <tbody id="behaviorTable"></tbody>
                    </table>
                </div>
            </section>
        </section>

        <section class="panel" id="systemPanel">
            <section class="form-card">
                <div class="section-title">
                    <h2>System Control</h2>
                    <span>Monitor data health and export backup</span>
                </div>
                <div class="system-grid">
                    <div>
                        <strong>Database</strong>
                        <span>Connected through XAMPP MySQL</span>
                    </div>
                    <div>
                        <strong>Security</strong>
                        <span>Role based sessions enabled</span>
                    </div>
                    <div>
                        <strong>Backup</strong>
                        <a href="../api/backup.php">Download JSON backup</a>
                    </div>
                </div>
            </section>
            <section class="table-card system-log-card">
                    <div class="section-title">
                        <h2>Staff Activity Logs</h2>
                        <span>Monitor staff actions and system changes</span>
                    </div>
                    <div class="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Action</th>
                                    <th>Entity</th>
                                    <th>Time</th>
                                </tr>
                            </thead>
                            <tbody id="activityTable"></tbody>
                        </table>
                    </div>
                </section>
        </section>
    </main>

    <script src="../assets/JS/dashboard.js"></script>
</body>
</html>
