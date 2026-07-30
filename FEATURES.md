# 🌾 AgriOra - Enterprise Farmer Marketplace Architecture & Feature Map

**AgriOra** is a production-ready, direct Farmer-to-Customer digital e-commerce marketplace and agricultural management platform connecting agricultural producers directly with consumers.

---

## 🏗️ 1. Architecture Overview

- **Frontend Layer**: React 18, React Router v6, Axios HTTP Client, Recharts, Leaflet & React-Leaflet (Interactive Mapping), Dark Mode (`[data-theme="dark"]`), Reusable UI Component System (`Button`, `Card`, `Table`, `Pagination`, `LoadingSkeleton`, `ErrorState`, `Sidebar`, `CustomerHubModal`, `ProductDetailsModal`, `CompareModal`).
- **Backend Layer**: FastAPI (Python 3.10+), SQLAlchemy ORM, MySQL Relational Database Engine, PyJWT Authentication, Bcrypt Password Encryption, 60s TTL In-Memory Caching Engine.
- **Multi-Role Access Control (RBAC)**:
  1. **Farmer Role**: Multi-tenant produce catalog management, multi-photo galleries, weight variants, stock inventory, bank account management, earnings payout withdrawal requests.
  2. **Customer Role**: Product search, multi-criteria category/price/badge filtering, recently viewed produce, personalized recommendations, 4-step live order tracking timeline, wishlist, cart, 5% GST taxes, promo coupons, checkout, invoice generation (`INV-AGRI-2026-XXXXX`), and support tickets.
  3. **Admin Role**: Platform statistics dashboard, user account activation/suspension/deletion, role permissions (`Admin`, `Farmer`, `Customer`), farmer identity & land record verification queue, catalog moderation, broadcast push notifications, and 1-click **CSV Data Export**.

---

## 🔒 2. Enterprise Security Architecture

- **Bcrypt Password Hashing**: Passwords stored as salted `bcrypt` hashes with backward compatibility for legacy accounts.
- **JWT Authorization Tokens**: Issued upon login and registration (`access_token` & `refresh_token`).
- **Role-Based Authorization (RBAC)**: `require_admin`, `require_farmer`, `require_customer` dependencies enforcing **HTTP 403 Forbidden** for unauthorized access attempts.
- **Multi-Tenant Data Isolation**: Farmers can strictly view and edit only their own produce listings, stock, sales, bank accounts, and payout requests.

---

## 🗄️ 3. Database Schema (27 Verified Entities)

1. `users`: System user accounts (Admin, Farmer, Customer)
2. `farmers`: Farmer profile details & locations
3. `products`: Produce catalog with prices, stock, unit, variants, badges (`is_organic`, `is_seasonal`)
4. `product_images`: Multi-photo image gallery
5. `categories`: Dynamic produce categories
6. `inventory`: Stock levels & low stock threshold alerts
7. `orders`: Customer orders & fulfillment statuses
8. `order_items`: Purchased produce items
9. `cart`: Persistent customer shopping cart
10. `wishlist`: Customer saved crops
11. `reviews`: Customer crop reviews & star ratings
12. `notifications`: In-app notification logs
13. `addresses`: Customer shipping addresses
14. `payments`: Payment transaction logs
15. `deliveries`: Courier shipping partner & tracking numbers
16. `coupons`: Discount promo codes (`FRESH20`)
17. `farmer_verifications`: Land record verification applications
18. `farmer_documents`: Farmer identity documents
19. `farmer_bank_details`: Bank account & UPI details
20. `farmer_earnings`: Net earnings calculation
21. `withdrawal_requests`: Payout withdrawal requests
22. `support_tickets`: Customer support tickets
23. `contact_messages`: Contact form inquiries
24. `banners`: CMS promotional banners
25. `featured_products`: Highlighted homepage produce
26. `featured_farmers`: Highlighted partner farmers
27. `recently_viewed`: Recently viewed crops tracking

---

## ⚙️ 4. REST API Suite Overview

| Category | Route | Method | Description |
|---|---|---|---|
| **Auth** | `/auth/login` | POST | Authenticates user; returns signed JWT access & refresh tokens |
| **Auth** | `/api/customer/register` | POST | Registers new customer with bcrypt hash and JWT tokens |
| **Auth** | `/auth/refresh` | POST | Issues new access token from refresh token |
| **Admin** | `/api/admin/dashboard` | GET | Real-time marketplace metrics & recent activity feed |
| **Admin** | `/api/admin/users/{id}/role` | PUT | Updates user role (`admin`, `farmer`, `customer`) |
| **Admin** | `/api/admin/farmers/{id}/verify` | PUT | Verifies farmer identity & land records |
| **Admin** | `/api/admin/notifications/broadcast` | POST | Sends broadcast push notification to all users |
| **Farmer** | `/api/farmer/dashboard/{farmer_id}` | GET | Farmer sales count, gross revenue, pending orders & stats |
| **Farmer** | `/api/farmer/products` | POST | Multi-tenant produce listing with gallery & variants |
| **Farmer** | `/api/farmer/bank/{farmer_id}` | POST | Saves bank account details |
| **Farmer** | `/api/farmer/withdraw/{farmer_id}` | POST | Submits earnings payout withdrawal request |
| **Customer** | `/api/customer/products` | GET | Catalog browsing with search, category, price range, badges, sorting & pagination |
| **Customer** | `/api/customer/orders/{id}/track` | GET | Returns 4-step live order tracking status timeline |
| **Marketplace** | `/api/marketplace/home` | GET | 60s TTL cached homepage aggregation |
| **Marketplace** | `/api/marketplace/catalog` | GET | Unified catalog API for infinite scroll & pagination |
| **Orders** | `/orders/{id}/invoice` | GET | Generates structured tax invoice (`INV-AGRI-2026-XXXXX`) |
| **Payments** | `/orders/razorpay/create-order` | POST | Razorpay payment gateway order creation |
| **Payments** | `/orders/razorpay/verify` | POST | Razorpay payment signature verification & transaction logging |
| **Notifications** | `/notifications/send` | POST | Multi-channel notification dispatcher (In-App, Email, SMS, Web Push) |

---

## 🧪 5. Verification & Test Suite Summary

- `test_database_structure.py`: **PASSED** (27 DB entities verified)
- `test_auth_jwt.py`: **PASSED** (JWT tokens & RBAC verified)
- `test_admin_apis.py`: **PASSED** (Admin REST APIs & stats verified)
- `test_farmer_dashboard.py`: **PASSED** (Farmer store metrics & 403 isolation verified)
- `test_customer_apis.py`: **PASSED** (Customer search, filters & tracking verified)
- `test_marketplace_apis.py`: **PASSED** (Homepage 60s TTL caching & infinite scroll verified)
- `test_order_management.py`: **PASSED** (GST tax, shipping, invoice & Razorpay verified)
- `test_notification_system.py`: **PASSED** (Multi-channel notification triggers verified)
- `npm run build`: **PASSED** (Transformed 772 modules with 0 errors)
