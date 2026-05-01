const API_BASE = "../api/";
const role = document.body.dataset.role || "staff";
const isAdmin = role === "admin";

const state = {
  packages: [],
  bookings: [],
  queries: [],
  staff: [],
  customers: [],
  coordination: [],
  alerts: [],
  notifications: [],
  issues: [],
  reports: null,
  logs: []
};

function $(selector) {
  return document.querySelector(selector);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function money(value) {
  return "Rs. " + Number(value || 0).toLocaleString("en-LK");
}

function statusPill(status) {
  return '<span class="status-pill ' + escapeHtml(status) + '">' + escapeHtml(status || "none") + "</span>";
}

function listToText(value) {
  return Array.isArray(value) ? value.join("\n") : "";
}

function textToList(value) {
  return String(value || "")
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function showNotice(message, type = "success") {
  const notice = $("#dashboardNotice");
  if (!notice) return;
  notice.textContent = message || "";
  notice.className = "notice " + type;
}

async function api(path, options = {}) {
  const config = {
    credentials: "same-origin",
    headers: { Accept: "application/json" },
    ...options
  };

  if (config.body instanceof FormData) {
    delete config.headers["Content-Type"];
  } else if (config.body && typeof config.body !== "string") {
    config.headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(API_BASE + path, config);
  const text = await response.text();
  let payload;

  try {
    payload = text ? JSON.parse(text) : {};
  } catch (error) {
    throw new Error("Invalid server response.");
  }

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Request failed.");
  }

  return payload;
}

function switchPanel(panelId) {
  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === panelId);
  });
  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.panel === panelId);
  });
}

function formPayload(form) {
  const data = {};
  new FormData(form).forEach((value, key) => {
    if (value instanceof File && value.name === "") return;
    if (key === "permissions") {
      data.permissions = data.permissions || [];
      data.permissions.push(value);
      return;
    }
    data[key] = value;
  });

  ["itinerary", "included", "excluded", "highlights", "activities", "media"].forEach((name) => {
    if (Object.prototype.hasOwnProperty.call(data, name)) {
      data[name] = textToList(data[name]);
    }
  });

  return data;
}

function packageFormData(form) {
  const data = new FormData(form);
  ["itinerary", "included", "excluded", "highlights", "activities", "media"].forEach((name) => {
    data.set(name, JSON.stringify(textToList(form.elements[name]?.value || "")));
  });
  return data;
}

async function loadPackages() {
  const payload = await api("packages.php?include_inactive=1");
  state.packages = payload.packages || [];
  renderPackages();
  fillBookingSelects();
}

async function loadAlerts() {
  const payload = await api("packages.php?alerts=1");
  state.alerts = payload.alerts || [];
  renderAlerts();
}

async function loadBookings() {
  const payload = await api("bookings.php");
  state.bookings = payload.bookings || [];
  renderBookings();
  renderRecentBookings();
  fillBookingSelects();
}

async function loadNotifications() {
  const payload = await api("bookings.php?notifications=1");
  state.notifications = payload.notifications || [];
  renderNotifications();
}

async function loadQueries() {
  const payload = await api("queries.php");
  state.queries = payload.queries || [];
  renderQueries();
}

async function loadTravel() {
  const payload = await api("travel.php");
  state.coordination = payload.coordination || [];
  renderCoordination();
}

async function loadIssues() {
  const payload = await api("travel.php?issues=1");
  state.issues = payload.issues || [];
  renderIssues();
}

async function loadReports() {
  if (!isAdmin) return;
  const payload = await api("reports.php");
  state.reports = payload;
  renderReports();
}

async function loadUsers() {
  if (!isAdmin) return;
  const staffPayload = await api("users.php?role=staff");
  const customerPayload = await api("users.php?role=customer");
  state.staff = staffPayload.users || [];
  state.customers = customerPayload.users || [];
  renderUsers();
}

async function loadLogs() {
  if (!isAdmin) return;
  const payload = await api("users.php?logs=1");
  state.logs = payload.logs || [];
  renderActivity();
}

function renderSummary() {
  const cards = $("#summaryCards");
  if (!cards) return;

  const pending = state.bookings.filter((booking) => booking.status === "pending").length;
  const verified = state.bookings.filter((booking) => booking.status === "verified").length;
  const confirmed = state.bookings.filter((booking) => booking.status === "confirmed").length;
  const revenue = state.bookings
    .filter((booking) => booking.status === "confirmed" || booking.status === "completed")
    .reduce((total, booking) => total + Number(booking.total_amount || 0), 0);
  const openIssues = state.issues.filter((issue) => issue.status === "open" || issue.status === "in_progress").length;

  const items = isAdmin
    ? [
        ["Total users", state.reports?.summary?.total_users ?? state.customers.length],
        ["Total bookings", state.reports?.summary?.total_bookings ?? state.bookings.length],
        ["Total revenue", money(state.reports?.summary?.total_revenue ?? revenue)],
        ["Staff members", state.reports?.summary?.total_staff ?? state.staff.length],
        ["Verified bookings", verified],
        ["Open issues", openIssues]
      ]
    : [
        ["Total bookings", state.bookings.length],
        ["Pending", pending],
        ["Verified", verified],
        ["Confirmed", confirmed],
        ["Low-seat alerts", state.alerts.filter((alert) => alert.status === "open").length],
        ["Open issues", openIssues]
      ];

  cards.innerHTML = items
    .map((item) => '<article class="summary-card"><span>' + escapeHtml(item[0]) + '</span><strong>' + escapeHtml(item[1]) + "</strong></article>")
    .join("");
}

function renderRecentBookings() {
  const table = $("#recentBookingsTable");
  if (!table) return;

  table.innerHTML = state.bookings
    .slice(0, 8)
    .map(
      (booking) => `
        <tr>
          <td>#${booking.id}</td>
          <td>${escapeHtml(booking.customer_name)}</td>
          <td>${escapeHtml(booking.package_name)}</td>
          <td>${escapeHtml(booking.travel_date)}</td>
          <td>${statusPill(booking.status)}</td>
          <td>${money(booking.total_amount)}</td>
        </tr>
      `
    )
    .join("");
}

function renderPackages() {
  const table = $("#packagesTable");
  if (!table) return;

  table.innerHTML = state.packages
    .map(
      (item) => `
        <tr>
          <td>
            <strong>${escapeHtml(item.name)}</strong><br>
            <small>${escapeHtml(item.type)} / ${escapeHtml(item.duration)}</small>
          </td>
          <td>${escapeHtml(item.destination)}</td>
          <td>
            ${money(item.final_price ?? item.price)}<br>
            <small>Base ${money(item.base_price)} / ${escapeHtml(item.discount_percent)}% off</small>
          </td>
          <td>
            ${escapeHtml(item.available_seats)} / ${escapeHtml(item.total_seats)}<br>
            <small>Alert at ${escapeHtml(item.low_seat_threshold)}</small>
          </td>
          <td>v${escapeHtml(item.current_version)}</td>
          <td>${statusPill(item.status)}</td>
          <td>
            <div class="action-row">
              <button class="table-action secondary" type="button" onclick="editPackage(${item.id})">Edit</button>
              <button class="table-action" type="button" onclick="viewVersions(${item.id})">Versions</button>
              <button class="table-action danger" type="button" onclick="deletePackage(${item.id})">Delete</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
}

function renderAlerts() {
  const table = $("#alertsTable");
  if (!table) return;

  table.innerHTML = state.alerts.length
    ? state.alerts
        .map(
          (alert) => `
            <tr>
              <td>${escapeHtml(alert.package_name)}</td>
              <td>${escapeHtml(alert.destination)}</td>
              <td>${statusPill(alert.severity)}</td>
              <td>${escapeHtml(alert.message)}</td>
              <td>${statusPill(alert.status)}</td>
            </tr>
          `
        )
        .join("")
    : '<tr><td colspan="5">No package alerts.</td></tr>';
}

function renderBookings() {
  const table = $("#bookingsTable");
  if (!table) return;

  table.innerHTML = state.bookings
    .map(
      (booking) => `
        <tr>
          <td>#${booking.id}</td>
          <td>
            <strong>${escapeHtml(booking.customer_name)}</strong><br>
            ${escapeHtml(booking.customer_email)}<br>
            ${escapeHtml(booking.customer_phone)}
          </td>
          <td>${escapeHtml(booking.package_name)}<br><small>${escapeHtml(booking.destination)}</small></td>
          <td>${escapeHtml(booking.travel_date)}</td>
          <td>${booking.travelers}</td>
          <td>
            ${statusPill(booking.payment_status)}<br>
            <input class="small-input" id="payment-${booking.id}" value="${escapeHtml(booking.payment_reference || "")}" placeholder="Payment ref">
          </td>
          <td>${statusPill(booking.status)}<br><small>${money(booking.total_amount)}</small></td>
          <td>
            <div class="stack-actions">
              <select id="status-${booking.id}">
                ${["pending", "verified", "confirmed", "completed", "cancelled", "rejected"]
                  .map((status) => '<option value="' + status + '"' + (status === booking.status ? " selected" : "") + ">" + status + "</option>")
                  .join("")}
              </select>
              <select id="paymentStatus-${booking.id}">
                ${["pending", "verified", "failed", "refunded"]
                  .map((status) => '<option value="' + status + '"' + (status === booking.payment_status ? " selected" : "") + ">" + status + "</option>")
                  .join("")}
              </select>
              <textarea id="note-${booking.id}" placeholder="Staff note">${escapeHtml(booking.staff_note || "")}</textarea>
              <label class="checkbox-line"><input type="checkbox" id="notify-${booking.id}" checked> Notify</label>
              <button class="table-action success" type="button" onclick="processBooking(${booking.id})">Process</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
}

function renderNotifications() {
  const table = $("#notificationsTable");
  if (!table) return;

  table.innerHTML = state.notifications.length
    ? state.notifications
        .map(
          (item) => `
            <tr>
              <td>#${escapeHtml(item.booking_id || "")}<br>${escapeHtml(item.customer_name || "")}</td>
              <td>${escapeHtml(item.channel)}</td>
              <td>${escapeHtml(item.recipient)}</td>
              <td>${escapeHtml(item.subject)}</td>
              <td>${statusPill(item.status)}</td>
            </tr>
          `
        )
        .join("")
    : '<tr><td colspan="5">No notification records yet.</td></tr>';
}

function renderQueries() {
  const table = $("#queriesTable");
  if (!table) return;

  table.innerHTML = state.queries
    .map(
      (query) => `
        <tr>
          <td>
            <strong>${escapeHtml(query.full_name)}</strong><br>
            ${escapeHtml(query.email)}<br>
            ${escapeHtml(query.phone || "")}
          </td>
          <td>${escapeHtml(query.subject)}</td>
          <td>${escapeHtml(query.message)}</td>
          <td>${statusPill(query.status)}</td>
          <td>
            <textarea class="reply-box" id="reply-${query.id}" placeholder="Type reply">${escapeHtml(query.reply || "")}</textarea>
            <div class="action-row">
              <button class="table-action success" type="button" onclick="replyQuery(${query.id})">Reply</button>
              <button class="table-action secondary" type="button" onclick="closeQuery(${query.id})">Close</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
}

function renderUsers() {
  const staffTable = $("#staffTable");
  if (staffTable) {
    staffTable.innerHTML = state.staff.map((user) => userRow(user, true)).join("");
  }

  const usersTable = $("#usersTable");
  if (usersTable) {
    usersTable.innerHTML = state.customers.map((user) => userRow(user, false)).join("");
  }
}

function userRow(user, staffView) {
  const nextStatus = user.status === "active" ? "blocked" : "active";
  const actionLabel = user.status === "active" ? "Block" : "Unblock";
  const permissions = Array.isArray(user.permissions) ? user.permissions : textToList(String(user.permissions || "").replace(/[\[\]"]/g, ""));

  if (!staffView) {
    return `
      <tr>
        <td>${escapeHtml(user.first_name + " " + user.last_name)}</td>
        <td>${escapeHtml(user.email)}</td>
        <td>${escapeHtml(user.phone || "")}</td>
        <td>${statusPill(user.status)}</td>
        <td>
          <div class="action-row">
            <button class="table-action warning" type="button" onclick="setUserStatus(${user.id}, '${nextStatus}')">${actionLabel}</button>
            <button class="table-action danger" type="button" onclick="deleteUser(${user.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }

  return `
    <tr>
      <td>${escapeHtml(user.first_name + " " + user.last_name)}<br><small>${escapeHtml(user.email)}</small></td>
      <td>${escapeHtml(user.email)}</td>
      <td>${escapeHtml(user.staff_role || user.phone || "")}</td>
      <td>${escapeHtml(permissions.join(", ") || user.phone || "")}</td>
      <td>${statusPill(user.status)}</td>
      <td>
        <div class="action-row">
          <button class="table-action warning" type="button" onclick="setUserStatus(${user.id}, '${nextStatus}')">${actionLabel}</button>
          <button class="table-action danger" type="button" onclick="deleteUser(${user.id})">Delete</button>
        </div>
      </td>
    </tr>
  `;
}

function fillBookingSelects() {
  ["coordinationBooking", "issueBooking"].forEach((id) => {
    const select = $("#" + id);
    if (!select) return;
    select.innerHTML =
      '<option value="">Select booking</option>' +
      state.bookings
        .map((booking) => '<option value="' + booking.id + '">#' + booking.id + " - " + escapeHtml(booking.customer_name) + " / " + escapeHtml(booking.package_name) + "</option>")
        .join("");
  });
}

function renderCoordination() {
  const table = $("#coordinationTable");
  if (!table) return;

  table.innerHTML = state.coordination
    .map(
      (item) => `
        <tr>
          <td>#${item.booking_id}<br>${escapeHtml(item.package_name)}<br>${escapeHtml(item.travel_date)}</td>
          <td>${escapeHtml(item.customer_name)}<br>${escapeHtml(item.customer_email || "")}</td>
          <td>${escapeHtml(item.hotel_name || "")}<br>${escapeHtml(item.hotel_address || "")}</td>
          <td>${escapeHtml(item.transport_type || "")}<br>${escapeHtml(item.driver_name || "")} ${escapeHtml(item.vehicle_number || "")}</td>
          <td>${escapeHtml(item.guide_name || "")}<br>${escapeHtml(item.guide_contact || "")}</td>
          <td>${statusPill(item.provider_status || "draft")}</td>
          <td>
            <div class="action-row">
              <button class="table-action secondary" type="button" onclick="editCoordination(${item.booking_id})">Edit</button>
              <a class="table-action" href="../api/travel.php?document=${item.booking_id}">Document</a>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
}

function renderIssues() {
  const table = $("#issuesTable");
  if (!table) return;

  table.innerHTML = state.issues.length
    ? state.issues
        .map(
          (issue) => `
            <tr>
              <td><strong>${escapeHtml(issue.title)}</strong><br>${escapeHtml(issue.description)}</td>
              <td>#${escapeHtml(issue.booking_id || "")}<br>${escapeHtml(issue.customer_name || "")}</td>
              <td>${statusPill(issue.priority)}</td>
              <td>${statusPill(issue.status)}</td>
              <td>
                <div class="action-row">
                  <button class="table-action warning" type="button" onclick="updateIssue(${issue.id}, 'in_progress')">In Progress</button>
                  <button class="table-action success" type="button" onclick="updateIssue(${issue.id}, 'resolved')">Resolve</button>
                  <button class="table-action secondary" type="button" onclick="updateIssue(${issue.id}, 'closed')">Close</button>
                </div>
              </td>
            </tr>
          `
        )
        .join("")
    : '<tr><td colspan="5">No operational issues.</td></tr>';
}

function renderReports() {
  const popularTable = $("#popularTable");
  if (popularTable) {
    popularTable.innerHTML = (state.reports?.popular_packages || [])
      .map(
        (item) => `
          <tr>
            <td>${escapeHtml(item.name)}</td>
            <td>${escapeHtml(item.destination)}</td>
            <td>${escapeHtml(item.booking_count)}</td>
            <td>${money(item.revenue)}</td>
          </tr>
        `
      )
      .join("");
  }

  const salesTable = $("#salesTable");
  if (salesTable) {
    salesTable.innerHTML = (state.reports?.sales_reports || [])
      .map(
        (item) => `
          <tr>
            <td>${statusPill(item.status)}</td>
            <td>${escapeHtml(item.booking_count)}</td>
            <td>${money(item.total_amount)}</td>
          </tr>
        `
      )
      .join("");
  }

  const behaviorTable = $("#behaviorTable");
  if (behaviorTable) {
    behaviorTable.innerHTML = (state.reports?.customer_behavior || [])
      .map(
        (item) => `
          <tr>
            <td>${escapeHtml(item.customer_name)}</td>
            <td>${escapeHtml(item.customer_email)}</td>
            <td>${escapeHtml(item.booking_count)}</td>
            <td>${money(item.total_spend)}</td>
          </tr>
        `
      )
      .join("");
  }

  renderBars("#destinationChart", state.reports?.destination_reports || [], "destination", "revenue");
  renderBars("#monthlyChart", state.reports?.monthly_reports || [], "month", "revenue");
}

function renderBars(selector, rows, labelKey, valueKey) {
  const target = $(selector);
  if (!target) return;

  const max = rows.reduce((value, row) => Math.max(value, Number(row[valueKey] || 0)), 0) || 1;
  target.innerHTML = rows.length
    ? rows
        .map((row) => {
          const width = Math.max(6, (Number(row[valueKey] || 0) / max) * 100);
          return `
            <div class="bar-row">
              <span>${escapeHtml(row[labelKey])}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div>
              <strong>${money(row[valueKey])}</strong>
            </div>
          `;
        })
        .join("")
    : "<p>No report data yet.</p>";
}

function renderActivity() {
  const table = $("#activityTable");
  if (!table) return;

  table.innerHTML = state.logs.length
    ? state.logs
        .map(
          (log) => `
            <tr>
              <td>${escapeHtml(log.user_name || "System")}<br><small>${escapeHtml(log.email || "")}</small></td>
              <td>${escapeHtml(log.action)}</td>
              <td>${escapeHtml(log.entity_type)} #${escapeHtml(log.entity_id || "")}</td>
              <td>${escapeHtml(log.created_at)}</td>
            </tr>
          `
        )
        .join("")
    : '<tr><td colspan="4">No activity logs yet.</td></tr>';
}

window.editPackage = function editPackage(id) {
  const item = state.packages.find((packageItem) => Number(packageItem.id) === Number(id));
  const form = $("#packageForm");
  if (!item || !form) return;
  const fields = form.elements;

  fields.id.value = item.id;
  fields.name.value = item.name || "";
  fields.destination.value = item.destination || "";
  fields.duration.value = item.duration || "";
  fields.days.value = item.days || 1;
  fields.base_price.value = item.base_price || item.price || 0;
  fields.seasonal_price.value = item.seasonal_price || "";
  fields.discount_percent.value = item.discount_percent || 0;
  fields.type.value = item.type || "";
  fields.total_seats.value = item.total_seats || 0;
  fields.available_seats.value = item.available_seats || 0;
  fields.low_seat_threshold.value = item.low_seat_threshold || 5;
  fields.image.value = item.image || "";
  fields.status.value = item.status || "active";
  fields.shortDescription.value = item.shortDescription || "";
  fields.fullDescription.value = item.fullDescription || "";
  fields.itinerary.value = listToText(item.itinerary);
  fields.activities.value = listToText(item.activities);
  fields.included.value = listToText(item.included);
  fields.excluded.value = listToText(item.excluded);
  fields.highlights.value = listToText(item.highlights);
  fields.media.value = listToText(item.media);
  fields.discounts.value = item.discounts || "";
  fields.offer.value = item.offer || "";
  fields.update_note.value = "";
  switchPanel("packagesPanel");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.viewVersions = async function viewVersions(id) {
  try {
    const payload = await api("packages.php?versions=" + id);
    const versions = payload.versions || [];
    const details = versions.length
      ? versions.map((item) => "v" + item.version_no + " - " + (item.update_note || "Package update") + " - " + item.created_at).join("\n")
      : "No previous versions for this package yet.";
    alert(details);
  } catch (error) {
    showNotice(error.message, "error");
  }
};

window.deletePackage = async function deletePackage(id) {
  if (!confirm("Delete this package? A version snapshot will be saved first.")) return;
  try {
    await api("packages.php?id=" + id, { method: "DELETE" });
    showNotice("Package deleted.");
    await reloadOperationalData();
  } catch (error) {
    showNotice(error.message, "error");
  }
};

window.processBooking = async function processBooking(id) {
  try {
    await api("bookings.php", {
      method: "PATCH",
      body: {
        id,
        status: $("#status-" + id)?.value,
        payment_status: $("#paymentStatus-" + id)?.value,
        payment_reference: $("#payment-" + id)?.value,
        staff_note: $("#note-" + id)?.value,
        notify: $("#notify-" + id)?.checked
      }
    });
    showNotice("Booking processed.");
    await reloadOperationalData();
  } catch (error) {
    showNotice(error.message, "error");
  }
};

window.replyQuery = async function replyQuery(id) {
  const reply = $("#reply-" + id)?.value || "";
  try {
    await api("queries.php", { method: "PATCH", body: { id, reply, status: "replied" } });
    showNotice("Reply saved.");
    await reloadOperationalData();
  } catch (error) {
    showNotice(error.message, "error");
  }
};

window.closeQuery = async function closeQuery(id) {
  try {
    await api("queries.php", { method: "PATCH", body: { id, status: "closed" } });
    showNotice("Query closed.");
    await reloadOperationalData();
  } catch (error) {
    showNotice(error.message, "error");
  }
};

window.setUserStatus = async function setUserStatus(id, status) {
  try {
    await api("users.php", { method: "PATCH", body: { id, status } });
    showNotice("User status updated.");
    await Promise.all([loadUsers(), loadReports(), loadLogs()]);
    renderSummary();
  } catch (error) {
    showNotice(error.message, "error");
  }
};

window.deleteUser = async function deleteUser(id) {
  if (!confirm("Delete this user account?")) return;
  try {
    await api("users.php?id=" + id, { method: "DELETE" });
    showNotice("User removed.");
    await Promise.all([loadUsers(), loadReports(), loadLogs()]);
    renderSummary();
  } catch (error) {
    showNotice(error.message, "error");
  }
};

window.editCoordination = function editCoordination(bookingId) {
  const item = state.coordination.find((coordination) => Number(coordination.booking_id) === Number(bookingId));
  const form = $("#coordinationForm");
  if (!item || !form) return;
  const fields = form.elements;

  fields.booking_id.value = item.booking_id;
  fields.hotel_name.value = item.hotel_name || "";
  fields.hotel_address.value = item.hotel_address || "";
  fields.transport_type.value = item.transport_type || "";
  fields.driver_name.value = item.driver_name || "";
  fields.vehicle_number.value = item.vehicle_number || "";
  fields.guide_name.value = item.guide_name || "";
  fields.guide_contact.value = item.guide_contact || "";
  fields.emergency_contact.value = item.emergency_contact || "";
  fields.provider_status.value = item.provider_status || "draft";
  fields.transport_details.value = item.transport_details || "";
  fields.schedule_notes.value = item.schedule_notes || "";
  fields.final_itinerary.value = item.final_itinerary || "";
  switchPanel("travelPanel");
};

window.updateIssue = async function updateIssue(id, status) {
  try {
    await api("travel.php", { method: "PATCH", body: { action: "update_issue", id, status } });
    showNotice("Issue updated.");
    await reloadOperationalData();
  } catch (error) {
    showNotice(error.message, "error");
  }
};

async function reloadOperationalData() {
  await Promise.all([
    loadPackages(),
    loadAlerts(),
    loadBookings(),
    loadNotifications(),
    loadQueries(),
    loadTravel(),
    loadIssues(),
    isAdmin ? loadReports() : Promise.resolve(),
    isAdmin ? loadUsers() : Promise.resolve(),
    isAdmin ? loadLogs() : Promise.resolve()
  ]);
  renderSummary();
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => switchPanel(button.dataset.panel));
  });

  $("#logoutBtn")?.addEventListener("click", async () => {
    await api("auth.php?action=logout", { method: "POST" });
    window.location.href = "../login.html";
  });

  $("#packageForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const id = form.elements.id.value;
    const method = id ? "POST" : "POST";
    const data = packageFormData(form);
    if (id) {
      data.set("id", id);
      data.set("_method", "PUT");
    }

    try {
      await api("packages.php" + (id ? "?id=" + id : ""), { method: id ? "POST" : method, body: data });
      form.reset();
      $("#packageId").value = "";
      showNotice("Package saved with validation and version control.");
      await reloadOperationalData();
    } catch (error) {
      showNotice(error.message, "error");
    }
  });

  $("#resetPackageBtn")?.addEventListener("click", () => {
    $("#packageForm")?.reset();
    if ($("#packageId")) $("#packageId").value = "";
  });

  $("#staffForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      await api("users.php", { method: "POST", body: formPayload(event.currentTarget) });
      event.currentTarget.reset();
      showNotice("Staff account added with role permissions.");
      await Promise.all([loadUsers(), loadReports(), loadLogs()]);
      renderSummary();
    } catch (error) {
      showNotice(error.message, "error");
    }
  });

  $("#coordinationForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      await api("travel.php", { method: "POST", body: formPayload(event.currentTarget) });
      showNotice("Travel details updated and document generated.");
      await reloadOperationalData();
    } catch (error) {
      showNotice(error.message, "error");
    }
  });

  $("#issueForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      await api("travel.php", { method: "POST", body: formPayload(event.currentTarget) });
      event.currentTarget.reset();
      showNotice("Issue escalation created.");
      await reloadOperationalData();
    } catch (error) {
      showNotice(error.message, "error");
    }
  });
}

async function init() {
  bindEvents();

  try {
    await reloadOperationalData();
  } catch (error) {
    showNotice(error.message, "error");
  }
}

init();
