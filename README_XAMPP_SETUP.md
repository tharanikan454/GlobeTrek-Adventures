# GlobeTrek Adventures - XAMPP Setup

This project now has a PHP + MySQL backend for the existing HTML, CSS, and JS frontend.

## 1. Move project to XAMPP

Copy the full `GlobeTrek Adventures` folder into:

```text
C:\xampp\htdocs\
```

Final path example:

```text
C:\xampp\htdocs\GlobeTrek Adventures\
```

## 2. Start XAMPP

Open XAMPP Control Panel and start:

- Apache
- MySQL

## 3. Create database and sample data

Open this URL in browser:

```text
http://localhost/GlobeTrek%20Adventures/setup.php
```

It creates:

- `globetrek_adventures` database
- users, packages, bookings, queries, and travel coordination tables
- default admin, staff, and customer accounts
- Sri Lanka tour packages for Jaffna, Colombo, Kandy, Nuwara Eliya, Badulla, and Galle

## 4. Login details

Admin:

```text
Email: admin@gmail.com
Password: admin123
```

Staff:

```text
Email: staff@gmail.com
Password: staff123
```

Customer:

```text
Email: demo@gmail.com
Password: travel123
```

## 5. Main pages

Website:

```text
http://localhost/GlobeTrek%20Adventures/index.html
```

Login:

```text
http://localhost/GlobeTrek%20Adventures/login.html
```

Admin dashboard:

```text
http://localhost/GlobeTrek%20Adventures/admin/dashboard.php
```

Staff dashboard:

```text
http://localhost/GlobeTrek%20Adventures/staff/dashboard.php
```

## Features Added

- Customer register/login with MySQL
- Role based login redirect for Admin, Staff, and Customer
- Admin dashboard with users, staff roles, RBAC permissions, reports, logs, and backup
- Staff dashboard with packages, bookings, queries, travel coordination, and issue handling
- Advanced package add/edit/delete with pricing strategy, seats, media upload, validation, version history, and low-seat alerts
- Booking lifecycle: pending, verified, confirmed, completed, cancelled, rejected
- Manual payment verification, availability checks, customer notification records, and seat deduction/restoration
- Customer inquiry storage and staff replies
- Hotel, transport, driver, guide, final itinerary, emergency contact, and confirmation document generation
- Business intelligence tables, chart-style dashboard, and CSV export
