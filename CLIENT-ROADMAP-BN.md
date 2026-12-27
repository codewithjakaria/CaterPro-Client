# CaterPro Client: ধাপে ধাপে কাজের পরিকল্পনা

এই পরিকল্পনা assignment-এর client-side কাজকে ছোট ধাপে সাজায়। একবারে একটি ধাপ করুন। ধাপের checklist মিলিয়ে তারপর সেই কাজের commit দিন। Client এখনো ফাঁকা, তাই শুরু হবে Next.js project setup দিয়ে। Server-এর plan দেখতে পাশের [SERVER-ROADMAP-BN.md](../CaterPro-Server/SERVER-ROADMAP-BN.md) দেখুন।

## Client-এর কাজ কী

Client হবে customer, Catering Manager ও Admin-এর ব্যবহার করা website। এটি page দেখাবে, form-এর input validate করবে, server API-তে request পাঠাবে, loading/error state দেখাবে এবং signed-in user-কে তার dashboard-এ নেবে। Price, role, payment success বা booking permission-এর চূড়ান্ত সিদ্ধান্ত server নেবে।

## Beginner-friendly folder structure

```text
CaterPro-Client/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── packages/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── dashboard/
│       ├── customer/
│       ├── manager/
│       └── admin/
├── components/
│   ├── layout/
│   ├── packages/
│   ├── forms/
│   └── dashboard/
├── lib/
│   ├── api.ts
│   └── auth-client.ts
├── types/
└── .env.local.example
```

একটি page-এর reusable UI `components/`-এ, server call `lib/api.ts`-এ এবং BetterAuth client `lib/auth-client.ts`-এ রাখুন। প্রথম দিনেই অতিরিক্ত folder বা abstraction বানাবেন না; code বড় হলে ভাগ করবেন।

## ধাপ ১: Next.js project চালু করা

**কাজ:** Client folder-এ Next.js App Router project তৈরি করুন। TypeScript, Tailwind এবং প্রয়োজনীয় UI library বেছে নিন। `npm run dev` দিয়ে local site চালু করুন।

**শেষ হয়েছে যখন:** `http://localhost:3000` খুললে Next.js page আসে এবং `npm run build` চলে।

**Commit message:** `chore: create Next.js client app`

## ধাপ ২: Client environment ও API helper

**কাজ:** `.env.local.example`-এ `NEXT_PUBLIC_API_URL=http://localhost:5000` দিন। `lib/api.ts`-এ base URL থেকে server request করার ছোট helper বানান। Request-এ JSON header ও session cookie পাঠানোর নিয়ম রাখুন।

`NEXT_PUBLIC_` variable browser-এ দেখা যায়, তাই সেখানে MongoDB, BetterAuth secret, Google client secret, Gemini key বা payment secret রাখবেন না।

**শেষ হয়েছে যখন:** client local server-এর `/api/health` পড়তে পারে; network error হলে blank page না দেখিয়ে message দেখায়।

**Commit message:** `chore: configure client API connection`

## ধাপ ৩: Design tokens ও reusable UI

**কাজ:** CaterPro-এর color, font, spacing, button, input, card, badge ও container style ঠিক করুন। Contrast ও keyboard focus দেখা যায় কি না নিশ্চিত করুন। একই button/card-এর জন্য বারবার আলাদা style লিখবেন না।

**শেষ হয়েছে যখন:** একটি sample card ও form desktop/mobile-এ একই visual rule মেনে চলে।

**Commit message:** `style: add CaterPro design tokens`

## ধাপ ৪: Global layout ও navigation

**কাজ:** Logo, website name এবং Home, Catering Services, About Us, Contact link-সহ responsive navbar বানান। Logged-out অবস্থায় Login/Register; logged-in অবস্থায় profile menu, Dashboard এবং Logout দেখান। Mobile menu যোগ করুন।

**শেষ হয়েছে যখন:** links ঠিক page-এ যায়, mobile menu ব্যবহারযোগ্য, login state অনুযায়ী navbar বদলায়।

**Commit message:** `feat: add responsive site navigation`

## ধাপ ৫: Footer ও basic pages

**কাজ:** Footer-এ short description, quick links, contact/social links, copyright এবং newsletter UI যোগ করুন। About Us ও Contact page-এর basic content/layout তৈরি করুন। Newsletter backend না থাকলে UI-তেই রাখুন।

**শেষ হয়েছে যখন:** সব public page-এ একই footer আসে এবং links কাজ করে।

**Commit message:** `feat: add footer and public information pages`

## ধাপ ৬: Loading, empty, error ও not-found UI

**কাজ:** Shared loading spinner/skeleton, empty state, API error message এবং custom 404 page বানান। Form submit, login এবং payment start-এর সময় button/loading feedback দেখান।

**শেষ হয়েছে যখন:** data আসতে দেরি হলে blank page হয় না; invalid URL ও API error-এ ব্যবহারযোগ্য message আসে।

**Commit message:** `feat: add shared loading and error states`

## ধাপ ৭: Home page hero ও how-it-works

**কাজ:** Catering/event image, পরিষ্কার heading/description, “Explore Catering Services” ও “Become a Catering Partner” CTA দিন। Explore → booking request → confirmation → event-এর ৩–৪টি ধাপ দেখান।

**শেষ হয়েছে যখন:** CTA সঠিক page-এ যায়; mobile-এ heading/image overlap করে না।

**Commit message:** `feat: build CaterPro homepage hero`

## ধাপ ৮: Home page dynamic content

**কাজ:** `/api/packages/featured` ও `/api/categories` থেকে featured package এবং popular category আনুন। Package card-এ image, name, price/person, minimum guest, category ও details link দিন। Server data না থাকলে empty state দেখান। Testimonials API থাকলে dynamic দেখান; না থাকলে assignment-এর সীমা মেনে static section রাখুন।

**শেষ হয়েছে যখন:** browser-এ hard-coded package নয়, API response দেখা যায়; loading ও empty state কাজ করে।

**Commit message:** `feat: load homepage packages from API`

## ধাপ ৯: All packages page ও package card

**কাজ:** `/packages` page-এ responsive card grid, total count, details link এবং consistent card size বানান। Page-এর data backend থেকে আনুন।

**শেষ হয়েছে যখন:** package count API result-এর সঙ্গে মেলে; empty/error/loading state দেখা যায়।

**Commit message:** `feat: add catering packages page`

## ধাপ ১০: Search, filter, sort, pagination — Challenge 1 client অংশ

**কাজ:** Package name search, category, price range, low-to-high/high-to-low sort, pagination ও clear-filter control দিন। প্রতিটি change-এ query parameter দিয়ে backend API-তে request পাঠান।

শুধু page-এ আগে আনা সব package browser-এ filter করবেন না। API-তে `search`, `category`, `minPrice`, `maxPrice`, `sort`, `page`, `limit` query পাঠানোর সঙ্গে UI state মিলিয়ে রাখুন।

**শেষ হয়েছে যখন:** search/filter/sort বদলালে server query হয়; page বদলালে সঠিক result আসে; clear করলে default list ফেরে।

**Commit message:** `feat: connect package filters to backend queries`

## ধাপ ১১: Package details page

**কাজ:** `/packages/[id]`-এ পুরো description, image, category, fixed price/person, minimum guest, menu item name/description/category/image, extra information এবং Manager/business info দেখান। “Book this package” button দিন।

**শেষ হয়েছে যখন:** invalid package ID-এর জন্য not-found UI আসে; menu ও business details দেখা যায়।

**Commit message:** `feat: add package details page`

## ধাপ ১২: BetterAuth forms

**কাজ:** BetterAuth client তৈরি করে Register, Login ও Logout UI wire করুন। Signup-এ name, email, password ও profile info নিন। Google sign-in button যোগ করুন। Client API call-এ credential/session cookie পাঠান; server-এর CORS origin-এর সঙ্গে local origin মিলিয়ে রাখুন।

Signup form থেকে `manager` বা `admin` role পাঠাবেন না। নতুন account customer হবে। Google OAuth-এর actual login browser-এ test করুন; Thunder Client শুধু redirect শুরু হওয়া দেখায়।

**শেষ হয়েছে যখন:** email signup/login/logout চলে; refresh-এর পর session থাকে; ভুল credential-এ message আসে; Google consent শেষে app-এ ফেরে।

**Commit message:** `feat: connect BetterAuth login and registration`

## ধাপ ১৩: Auth state ও protected dashboard layout

**কাজ:** Signed-in user/session state shared জায়গায় রাখুন। Protected page-এ session check করুন। Role অনুযায়ী customer, manager বা admin dashboard-এ পাঠান। Sidebar, header, profile summary ও mobile layout বানান।

Frontend route hide করা শুধু UI-এর কাজ; permission-এর আসল check server-এ হবে। Protected API call-এ BetterAuth JWT token থাকলে `Authorization: Bearer <token>` যোগ করুন।

**শেষ হয়েছে যখন:** refresh-এর পর logged-in user login page-এ পড়ে থাকে না; ভুল role-এর dashboard link দেখা যায় না এবং server API-ও request আটকায়।

**Commit message:** `feat: add role-based dashboard shell`

## ধাপ ১৪: Customer booking form

**কাজ:** Package থেকে booking form-এ event type, date, location, guest count ও special instruction নিন। Guest count minimum-এর নিচে গেলে client validation দেখান। Booking পাঠালে server-এর response-এ থাকা calculated amount দেখান।

Browser থেকে পাঠানো price/total display-এর জন্য হলেও server তা বিশ্বাস করবে না।

**শেষ হয়েছে যখন:** invalid date/guest count submit হয় না; success হলে booking details ও pending status দেখা যায়।

**Commit message:** `feat: add customer booking form`

## ধাপ ১৫: Customer dashboard ও booking details

**কাজ:** Total/pending/confirmed/completed/paid summary, recent bookings, My Bookings list, booking details, progress, payment history ও profile page তৈরি করুন। Pending request-এ cancel control দিন। Completed এবং unpaid হলে payment button দেখান।

**শেষ হয়েছে যখন:** customer নিজের booking/data দেখে; status server response-এর সঙ্গে মেলে; pending ছাড়া cancel option নেই।

**Commit message:** `feat: add customer bookings dashboard`

## ধাপ ১৬: Manager package ও menu editor

**কাজ:** Manager dashboard-এ own package list এবং create/edit form বানান। Menu items package form-এর ভেতরে add/edit/remove করুন—আলাদা menu page বানাবেন না। Price/person, minimum guest, category, image ও description দিন। Delete হলে archived package UI-তে “Archived” হিসেবে দেখাতে পারেন।

**শেষ হয়েছে যখন:** Manager নিজের package CRUD করে; অন্য manager-এর package modify করতে পারে না; validation message থাকে।

**Commit message:** `feat: add manager package editor`

## ধাপ ১৭: Manager booking ও event workflow

**কাজ:** Booking request list/details, accept/reject control এবং confirmed event list বানান। Status `confirmed`, `preparation`, `in_progress`, `completed` হিসেবে দেখান। Manager price বদলাতে, quote/negotiation করতে বা Paid mark করতে পারবে না।

**শেষ হয়েছে যখন:** role অনুযায়ী শুধু নিজের request দেখা যায়; status update server থেকে refresh হয়ে আসে।

**Commit message:** `feat: add manager event workflow UI`

## ধাপ ১৮: Admin dashboard

**কাজ:** Admin overview, manager/customer management, category CRUD, all packages, all bookings ও all transactions-এর page বানান। Search/filter যেখানে server API আছে সেখানে query হিসেবে পাঠান। Role change/disable, package visibility ও destructive action-এর আগে confirmation dialog দেখান।

**শেষ হয়েছে যখন:** Admin-only link ও page ঠিক কাজ করে; API response না এলে loading/error/empty state দেখা যায়।

**Commit message:** `feat: add admin management dashboard`

## ধাপ ১৯: Payment UI ও return flow

**কাজ:** Customer Completed booking থেকে server-এর payment-start endpoint ডাকবে। Server যে checkout URL/session দেয়, browser সেটাতে যাবে। Return/success page-এ server থেকে booking/payment status আবার আনুন। Frontend নিজে `Paid` লিখবে না বা amount নির্ধারণ করবে না।

**শেষ হয়েছে যখন:** unpaid completed booking থেকে payment শুরু হয়; pending/failed/paid response আলাদা UI-তে দেখায়; duplicate click হলে repeated payment শুরু না হয়।

**Commit message:** `feat: add checkout and payment result screens`

## ধাপ ২০: AI Assistant ও শেষ design polish

**কাজ:** CaterPro Assistant chat UI বানান। Event type, guest count, budget ও food preference নিয়ে server assistant endpoint-এ পাঠান। Loading, retry ও error state দিন। Recommendation-এ server থেকে আসা package name/price ব্যবহার করুন।

Home testimonials, CTA, hover/focus feedback, consistent image crop, dashboard table mobile layout এবং X social logo-ও মিলিয়ে নিন।

**শেষ হয়েছে যখন:** assistant উত্তর ও package suggestion দেখায়; API error-এ chat আটকে থাকে না; সব page responsive।

**Commit message:** `feat: add CaterPro assistant chat UI`

## ধাপ ২১: Client deployment, README ও final check

- [ ] সব link, form, loading, empty, error ও 404 state হাতে check করা।
- [ ] `npm run build` সফল।
- [ ] `NEXT_PUBLIC_API_URL` live server URL-এ set করা।
- [ ] Production frontend origin server-এর `FRONTEND_URL`/CORS allowlist-এ আছে।
- [ ] Client থেকে auth cookie/token পাঠানো হচ্ছে এবং session refresh টিকে থাকে।
- [ ] সব private API call-এ সঠিক token আছে।
- [ ] Payment success দেখানোর আগে server payment verify করেছে।
- [ ] প্রতিটি Next.js route direct open ও refresh করলে deploy-এ চলে।
- [ ] Client README-তে purpose, live URL, features এবং ব্যবহৃত npm packages আছে।
- [ ] Client repo-তে কমপক্ষে ২০টি অর্থপূর্ণ commit আছে।

**Commit message:** `docs: add client setup and deployment notes`

## Commit করার নিয়ম

প্রতি ধাপে একটি ছোট feature রাখুন। `npm run build` বা সংশ্লিষ্ট check চালিয়ে কাজটি দেখুন, তারপর descriptive commit message দিন। Empty commit বা শুধু সংখ্যা পূরণের জন্য commit দেবেন না। Suggested message কাজের সঙ্গে মিলিয়ে বদলাতে পারেন।

