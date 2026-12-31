
# CaterPro – Catering Service Management Platform (Client)

CaterPro is a full-stack online catering service management platform built to connect customers with professional catering businesses. Customers can browse catering packages and menus, submit event booking requests, track service progress, pay after service completion, and get package recommendations from the AI-powered CaterPro Assistant.

## Live Deployment

- **Live URL:** https://cater-pro-client-two.vercel.app
- **Client Repository:** https://github.com/codewithjakaria/CaterPro-Client
- **Server Repository:** Add your Express.js server repository URL here

## Key Features

- **Role-Based Access Control (RBAC):** Dedicated dashboards and route guards for **Customer**, **Catering Manager**, and **Admin**, paired with BetterAuth sessions and JWT verification.
- **Package Discovery & Filtering:** Browse featured and all catering packages (`/packages`), inspect package details and included menus (`/packages/[id]`), and search, filter, sort, and paginate via backend queries.
- **Pay-After-Completion Booking Flow:** Customers submit booking requests with event details and guest counts; managers review, accept/reject, and update progress (`Confirmed` → `Preparation` → `In Progress` → `Completed`) before online payment verification.
- **Manager & Admin Consoles:** CRUD package management with embedded menu items, booking request handling, revenue/pipeline analytics, category management, user/manager oversight, and transaction monitoring.
- **AI Catering Assistant:** Conversational assistant helping users compare packages, budgets, menus, and booking/payment steps using backend-secured AI integration.

## npm Packages Used

- **Framework & Routing:** `next`, `react`, `react-dom`
- **Language & Styling:** `typescript`, `tailwindcss`
- **Auth & Data Fetching:** `better-auth` (or your client auth helper), `lucide-react`
- **Animations & UI:** `framer-motion` (update with the exact UI/chart packages installed in your `package.json`)

## Environment Variables

Configure your frontend environment variables in `.env.local` (and Vercel project settings):

- `NEXT_PUBLIC_API_URL` — https://caterpro-server-b5mo.onrender.com
- `NEXT_PUBLIC_APP_URL` — https://cater-pro-client-two.vercel.app
- Any additional public auth/payment configuration keys required by your client build (keep secrets and MongoDB credentials strictly on the server)
