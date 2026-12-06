# CHMSU Mobile Library Resource Application (MoliRA)

## 1. Project Overview

The **CHMSU Mobile Library Resource Application (MoliRA)** is an academic prototype platform developed for **Carlos Hilado Memorial State University (CHMSU) – Talisay Campus Library**. It unifies student library access and librarian circulation management under a shared **Flutter + Static Web + Supabase** architecture with role-based access control and real-time updates.



---

## 2. System Modules

1. **Student Mobile App (`lib/`)** — A Flutter mobile application (`home_screen.dart`, `catalog_screen.dart`, `activity_screen.dart`, `notifications_screen.dart`) for browsing print books and e-resources by category, submitting borrow requests, accessing digital resources, tracking active loans and borrowing history, and receiving automated alerts.
2. **Librarian Web Portal (`web/`)** — A static HTML/CSS/JS web application (`librarian.html`, `dashboard.html`, `reservations.html`, `catalog.html`, `analytics.html`, `reports.html`) for managing borrow requests, circulation checkouts and returns, catalog inventory, animated usage analytics, and CSV/PDF report exports.
3. **Supabase Backend (`supabase/`)** — PostgreSQL schema, Row Level Security (RLS) policies, and RPC functions/triggers (`20261123000001_initial_schema.sql`, `seed.sql`) powering authentication, circulation workflows, digital access logging, and automated notifications.

---

## 3. Key Features of Each Module

### Student Mobile App (`lib/`)
- **4-Tab Navigation (`student_shell.dart`)**: Streamlined **Home**, **Catalog**, **Borrow**, and **Alerts** tabs.
- **Category-Organized Catalog (`catalog_screen.dart`)**: Search and filter print books and e-books across 7 academic categories (*Thesis*, *Education & Teacher Training*, *Engineering & Architecture*, *Industrial Technology & Computer Studies*, *Arts, Humanities & Social Sciences*, *Mathematics & Pure Sciences*, and *Hospitality & Management*).
- **Unified Borrow & Reading Record (`activity_screen.dart`, `transaction_detail_screen.dart`)**: Track pending/approved borrow requests, active 7-day loans, overdue statuses, and past borrowing history (`TXN-...`).
- **Digital Access & Automated Alerts (`resource_detail_screen.dart`, `notifications_screen.dart`)**: Logs e-book accesses for analytics and delivers real-time pickup, due-soon, overdue, and library announcement alerts.

### Librarian Web Portal (`web/`)
- **Circulation Dashboard (`dashboard.html`)**: At-a-glance KPIs (*Registered users*, *Pending approvals*, *Active loans*, *Overdue items*), quick-action borrow queue, active/overdue return processing, and student broadcast announcements.
- **Borrowing Management (`reservations.html`)**: Full workflow for reviewing borrow requests (*Approve*, *Ready*, *Checkout*, *Cancel*) and recording book returns.
- **Paginated Catalog Management (`catalog.html`)**: Add/delete print books and e-resources by category, increment copy counts, filter by format/category, and browse 10 items per page.
- **Animated Library Analytics (`analytics.html`)**: Separated chronological charts for **Borrowed books over time** and **E-books over time**, a **Book categories used** donut chart, service snapshot metrics, and top-used resources.
- **Reports & Global Workspace Controls (`reports.html`, `supabase-client.js`)**: Export borrowing and request reports to CSV/PDF, plus a persistent topbar across all tabs for live notifications (new users, borrow requests, overdue returns), light/dark mode, and sign-out.

---

## 4. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Student Mobile App** | Flutter / Dart |
| **Librarian Web Portal** | HTML5, CSS3, Vanilla JavaScript, Google Material Symbols |
| **Backend & Database** | Supabase (PostgreSQL, Auth, Row Level Security, RPCs) |
| **Web Hosting** | Vercel (`https://chmsu-library-librarian.vercel.app`) |

---

## 5. Project Structure

```text
├── lib/                                 # Student Flutter mobile app
│   ├── main.dart
│   ├── auth_gate.dart
│   ├── login.dart                       # Student sign in
│   ├── register.dart                    # Student account registration
│   ├── student_shell.dart               # 4-tab navigation (Home, Catalog, Borrow, Alerts)
│   ├── home_screen.dart                 # Home discovery & quick categories
│   ├── catalog_screen.dart              # Searchable catalog with 7 category filters
│   ├── resource_detail_screen.dart      # Book details, borrow request & e-resource access
│   ├── activity_screen.dart             # Unified Borrow requests, active loans & history
│   ├── transaction_detail_screen.dart   # Borrowing transaction timeline
│   ├── notifications_screen.dart        # Student Alerts tab
│   ├── models/library_models.dart
│   ├── services/library_service.dart
│   ├── theme/app_theme.dart
│   └── widgets/
├── web/                                 # Librarian web portal
│   ├── index.html                       # Portal entry
│   ├── librarian.html                   # Librarian username/password sign in
│   ├── dashboard.html                   # Daily circulation hub & announcements
│   ├── reservations.html                # Borrowing management & returns
│   ├── catalog.html                     # Paginated catalog & inventory management
│   ├── analytics.html                   # Separated print/e-book charts & category donut
│   ├── reports.html                     # CSV & PDF report generator
│   ├── css/librarian.css
│   └── js/
└── supabase/                            # Backend SQL schema & seed data
    ├── config.toml
    ├── migrations/20261123000001_initial_schema.sql
    └── seed.sql
```

---

## 6. Running Locally

### 1. Librarian Web Portal (Browser)
Serve the `web/` directory with any static server (e.g., Node `npx serve`):
```powershell
npx serve web -l 3000
```
Open `http://localhost:3000/librarian.html` and sign in with your librarian credentials (or use Demo Mode when Supabase is not configured).

### 2. Student Mobile App (Flutter)
1. Install the Flutter SDK and run `flutter pub get`.
2. Run on an Android/iOS emulator or device:
   ```powershell
   flutter run --dart-define=SUPABASE_URL=YOUR_URL --dart-define=SUPABASE_PUBLISHABLE_KEY=YOUR_KEY
   ```
   *(If `--dart-define` values are omitted, the app launches in Demo Mode with Talisay campus sample records.)*

### 3. Supabase Backend Setup
Run `supabase/migrations/20261123000001_initial_schema.sql` and `supabase/seed.sql` in your Supabase SQL Editor or via `supabase db push`.
