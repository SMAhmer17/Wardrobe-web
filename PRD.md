# Wardrobe — E-Commerce Women's & Girls' Clothing Store
### Product Requirements Document & Phased Roadmap

---

## 1. Overview & Goals

**Product vision**: A modern, vibrant, animated e-commerce clothing store for women and girls only — fast, clean, and mobile-first, targeting the Pakistan market. No menswear, no accessories — apparel only, across Women and Girls categories. The storefront should feel on par with contemporary DTC fashion brands (bold visuals, smooth micro-interactions, effortless browsing), while the admin side gives full operational control over catalog, pricing, and orders.

**Target platforms**: Fully responsive across mobile, tablet, desktop, and large desktop — one codebase, no separate mobile app for now (mobile-readiness is architected in for later, see [Mobile-readiness](#mobile-readiness)).

**Core capabilities**:
- **Storefront** — browse products, view details, add to cart, check out — no account required.
- **Admin panel** — manage the product catalog, run sales/discounts, and process orders.

---

## 2. User Roles

| Role | Auth required? | Access |
|---|---|---|
| **Customer** | No | Lands directly on the store. Browses, adds to cart, and checks out as a guest — checkout collects name/address/contact info inline. No account creation, no login flow. |
| **Admin** | Yes | The only authenticated role. Logs in to access `/admin` for product CRUD, discount/sales management, and order management. |

---

## 3. Data Model (conceptual)

Described conceptually now — actual schema/migrations happen in Phase 4 (Supabase setup), not before.

- **Categories** — product groupings for women & girls only (e.g. Women, Girls, New Arrivals, Sale) — no menswear, no accessories
- **Products** — name, description, base price, category, images
- **Variants** — size/color combinations per product, each with its own stock count
- **Discounts** — % or flat-amount rules, applies to category/product/all, date range, usage limits
- **Orders** — guest order record: contact/shipping info, line items, totals, status
- **Order Items** — product/variant reference, quantity, price at time of purchase
- **Guest Carts** — session-based, no user association
- **Admin Users/Roles** — the only authenticated user table; customers never get a row here

---

## 4. Core User Flows

**Customer (no login)**
```
Browse (home / category) → Product Detail Page → Add to Cart → Guest Checkout → Order Confirmation
```

**Admin (login required)**
```
Login → Dashboard → Product CRUD | Discount Management | Order Management
```

---

## 5. Sitemap

**Storefront**
- `/` — Home (hero, featured collections, promo banners)
- `/category/[slug]` — Category / listing page (filters, sort, pagination)
- `/product/[slug]` — Product detail page (gallery, variant selector, add to cart)
- `/cart` — Cart (also available as a drawer)
- `/checkout` — Guest checkout (address → shipping → payment)
- `/search` — Search results

**Admin**
- `/admin/login` — Admin login
- `/admin` — Dashboard
- `/admin/products` — Product list, create/edit, delete
- `/admin/discounts` — Discount/sales rule manager
- `/admin/orders` — Order list and detail/status updates

---

## 6. Design Direction

- **Aesthetic**: Vibrant, modern, clean — generous whitespace, bold typography, confident use of color and imagery.
- **Animation**: Smooth page transitions, hover/zoom on product imagery, add-to-cart micro-interactions, cart drawer slide-ins. Framer Motion throughout, kept purposeful (never gratuitous — motion should guide attention, not distract).
- **Responsive breakpoints**: mobile, tablet, desktop, large desktop — every page/component designed mobile-first and verified at each breakpoint.
- **Accessibility baseline**: sufficient color contrast, keyboard navigability, semantic markup and ARIA labels on interactive elements.

---

## 7. Tech Stack

- **Frontend**: Next.js (App Router) + TypeScript, Tailwind CSS + shadcn/ui, Framer Motion
- **Backend** *(Phase 4+)*: Supabase (Postgres, Auth, Storage) — chosen over Firebase because the core admin features (product CRUD, discount rules, order/inventory transactions, sales reporting) are inherently relational and need SQL joins/transactions, not document-store modeling
- **Payments** *(Phase 5, TBD)*: This is a Pakistan-market store, so Stripe does not apply. A local payment option — JazzCash, Easypaisa, bank transfer, and/or cash-on-delivery — will be decided closer to Phase 5.
- **Hosting**: Vercel, for both the frontend-only client preview and eventual production (zero-config for Next.js, shareable preview URLs)

### Mobile-readiness
Backend logic will be exposed as proper API routes (not just Next.js Server Actions), so that a future native mobile app can call the same endpoints without a backend rewrite.

---

## 8. Phased Roadmap

### In scope now

- **Phase 0 — PRD & Foundations** *(this document)*
- **Phase 1 — Design System & UI Foundations** *(frontend only)*
  Next.js/Tailwind/shadcn/Framer Motion setup, design tokens (color, type scale, spacing, shadows), core reusable component library, responsive header/nav/footer shell.
- **Phase 2 — Storefront Pages** *(frontend, mock data)*
  Home, category/listing with filters, product detail page, cart, checkout UI, search — fully responsive and animated, built against local mock/dummy data.
- **Phase 3 — Admin Panel UI** *(frontend, mock data)*
  Admin layout (responsive sidebar), dashboard, product CRUD screens, discount rule manager, orders screen — all against mock data.

### Documented for later (not started yet)

- **Phase 3.5 — Deploy Frontend for Client Review**
  Deploy the frontend-only build (mock data, no backend/env secrets needed) to Vercel, share the preview URL with the client, collect feedback/sign-off before backend work begins.
- **Phase 4 — Backend Setup**
  Supabase schema, auth, API routes; swap mock data in the frontend for real API calls.
- **Phase 5 — Commerce Logic & Payments**
  Guest cart persistence, discount evaluation at checkout, integration with the chosen local Pakistani payment option, order confirmation emails.
- **Phase 6 — QA & Cross-Device Testing**
  Real-device testing (mobile/tablet/desktop), accessibility pass, bug bash.
- **Phase 7 — Deployment & Launch**
  Production Vercel deploy, Supabase production project, domain/SSL, analytics, post-launch monitoring.
