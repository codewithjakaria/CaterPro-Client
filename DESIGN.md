CaterPro — Exact UI Design Specification (DESIGN.md)
This specification documents the exact design tokens, shared components, layouts, responsive behavior, animations, states, and image bindings extracted verbatim from the CaterPro codebase so another coding agent can rebuild the UI without screenshots.
Important Codebase State Note: Public pages and shell chrome (Navbar, Footer, PackageCard, HomePage, PackagesPage, PackageDetailPage, AboutPage, ContactPage, ErrorPages) use the newer editorial token dialect (#FFFDF8, #D8E2D8, #ECEFE9, #43514A, #65726B, #C8821D, rounded-md/rounded-lg), whereas Auth, Booking Details, Dashboards, and older shared widgets (AuthPages, BookingDetailPage, CustomerDashboard, ManagerDashboard, AdminDashboard, DashboardLayout, SparklineKpi, StatusText, ConfirmDialog, AssistantWidget, ToastContext) use the earlier token dialect (#FFFDF9, #DCE6DC, #EDF2ED, #46544D, #68756E, #B47B2B, #D08A22, rounded-xl/rounded-2xl/rounded-3xl). Both exact values are documented below.
1. Tech Stack & Runtime Dependencies
Source: package.json, index.html, src/index.css
React: ^19.0.1
Tailwind CSS: ^4.3.3 with @tailwindcss/vite: ^4.3.3 (@import "tailwindcss"; in src/index.css)
Animations: framer-motion: ^15.0.3
Icons: lucide-react: ^0.546.0
Charts: recharts: ^3.11.3
PDF export: jspdf: ^4.2.1 (used by BookingDetailPage.tsx via src/lib/pdf.ts)
Fonts loaded via Google Fonts (index.html:12-14):
Fraunces (optical size 9..144, weights 500, 600, 700, italic 500)
IBM Plex Mono (weights 400, 500, 600)
Plus Jakarta Sans (weights 400, 500, 600, 700)
Document body defaults (index.html:16): bg-[#FAF6EE] text-[#17201C] antialiased
Routing (src/App.tsx): Custom context router (src/lib/router.tsx) with PublicShell (Navbar + <main className="flex-1"> + Footer + AssistantWidget) and ProtectedRoute (renders LoginPage inside PublicShell if unauthenticated, UnauthorizedPage inside PublicShell if role mismatched).
2. Design Tokens
2.1 Color Tokens
Core @theme Tokens (src/index.css:8-21)
CSS Variable	Value	Usage
--color-emerald-deep	#0F3D2E	Primary brand surface, headings on ivory, dark CTA buttons, sidebar background, primary chart stroke
--color-emerald-dark	#0A2C21	Slim top bar, footer background, hover state for #0F3D2E buttons, photo gradient scrims
--color-emerald-mid	#17523E	Map block fill in ContactPage.tsx:214
--color-saffron	#E9A23B	Primary warm accent, hero/register CTAs, focus outline, active sidebar pill, italic headline accents, mono price overlay
--color-saffron-dark	#C8821D	Hover state for saffron buttons, section eyebrow labels on ivory, numeric step labels
--color-saffron-soft	#FDF3E1	Soft saffron tint (Pending/Awaiting Payment badges, active timeline step, unread notification background, featured toggle)
--color-ivory	#FAF6EE	Global page background, form input background on #FFFDF8/#FFFDF9 cards, light text on dark emerald
--color-ivory-warm	#F4EFE4	Declared in @theme
--color-ivory-surface	#FFFDF8	Card/panel surface in public editorial pages, printed menu frame, sticky booking card
--color-ink	#17201C	Primary body/heading ink on light surfaces, dark text on #E9A23B buttons
--color-ink-secondary	#43514A	Secondary body copy in public editorial pages
--color-ink-muted	#65726B	Muted metadata, captions, labels in public editorial pages
--color-sage	#D8E2D8	Hairline borders and dividers in public editorial pages
--color-sage-soft	#ECEFE9	Image placeholder backgrounds, compact switcher track in Navbar.tsx
Additional Literal Colors Used in Components
Hex	Where Used	Purpose
#FFFDF9	AuthPages, DashboardLayout, SparklineKpi, StatusText, ConfirmDialog, AssistantWidget, ToastContext, BookingDetailPage, all 3 dashboards	Earlier card/surface white
#DCE6DC	Navbar utility bar/mobile text, Footer, DashboardLayout, AuthPages, SparklineKpi, StatusText, ConfirmDialog, AssistantWidget, ToastContext, BookingDetailPage, all 3 dashboards	Light sage text on dark emerald and border/divider color in legacy/dashboard views
#EDF2ED	DashboardLayout, AuthPages, BookingDetailPage, CustomerDashboard, ManagerDashboard, AdminDashboard, SparklineKpi, StatusText (skeleton), ConfirmDialog	Soft sage pill/table-header/hover fill
#ECEFEB	StatusText.tsx, BookingDetailPage.tsx, ManagerDashboard.tsx	Neutral badge/disabled state background
#46544D	AuthPages, DashboardLayout, ConfirmDialog, AssistantWidget, ToastContext, BookingDetailPage, all 3 dashboards	Legacy secondary body ink
#68756E	Same legacy/dashboard files	Legacy muted metadata ink
#525E58	StatusText.tsx	Neutral badge ink (Cancelled, Unpaid, Refunded)
#B47B2B	AuthPages, DashboardLayout, BookingDetailPage, CustomerDashboard, ManagerDashboard, AdminDashboard	Legacy warm saffron-brown eyebrow/accent text
#D08A22	BookingDetailPage, CustomerDashboard	Hover state for #E9A23B button in legacy/dashboard views
#8C5A0B	StatusText.tsx, AdminDashboard.tsx	Text color on #FDF3E1 badges
#E6ECE6	HomePage.tsx:117	Hero lead paragraph text
#C1D0C4	Footer.tsx:115	Hours subtext
#9BB0A3	Footer.tsx:137	Newsletter input placeholder
#A8BCB0	Footer.tsx:152	Footer copyright bar text
#5F8573	CustomerDashboard, ManagerDashboard, AdminDashboard	Chart series / KPI sparkline sage-green
#2A6B56	ManagerDashboard, AdminDashboard	Chart donut palette entry
#1E40AF / #EFF6FF	StatusText.tsx	Confirmed booking & Pending payment badge text / bg
#6B21A8 / #FAF5FF	StatusText.tsx	Preparation booking badge text / bg
#0F766E / #F0FDFA	StatusText.tsx, AuthPages.tsx:37	In Progress booking badge text / bg & "Good" password bar
#B91C1C / #991B1B / #FEF2F2 / #FECACA	Navbar, DashboardLayout, ConfirmDialog, StatusText, PackagesPage, ContactPage, AuthPages, BookingDetailPage, all 3 dashboards	Destructive actions, errors, Rejected/Failed badges, flagged issue alerts
Google brand marks	AuthPages.tsx:45-58	#4285F4, #34A853, #FBBC05, #EA4335
2.2 Typography Tokens
Source: src/index.css:4-6, 25-40, index.html:14
Role	Token / Font Stack	Applied To
Display (--font-display, .font-display)	"Fraunces", Georgia, serif	Auto-applied to h1, h2, h3, h4 and .font-display
UI Sans (--font-sans)	"Plus Jakarta Sans", system-ui, -apple-system, sans-serif	Default html body font
Monospace (--font-mono, .font-mono)	"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace	BDT prices, booking refs, TXN IDs, step indices (01–04), coordinates, KPI mono numbers
Tabular Numerals (.tabular-nums)	font-variant-numeric: tabular-nums	All prices, counts, dates, coordinates, badges
Exact Typographic Scale Used
Home Hero H1: text-[2.6rem] sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.04] tracking-[-0.02em] [text-wrap:balance] (HomePage.tsx:113)
Public Page H1 (Packages / Contact / About / PackageDetail / 404 / 403):
PackagesPage.tsx:254: text-4xl sm:text-5xl font-medium tracking-[-0.02em] leading-tight
PackageDetailPage.tsx:172: text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]
AboutPage.tsx:63: text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em]
ContactPage.tsx:48: text-4xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.08]
ErrorPages.tsx:22,72: text-4xl sm:text-5xl font-medium leading-[1.08]
Section H2 (Public): text-3xl sm:text-4xl (some lg:text-[2.75rem] or lg:text-5xl on Partner CTA), font-medium, tracking-[-0.015em], leading-[1.08–1.1]
Dashboard Header H1: text-lg sm:text-xl font-semibold leading-tight (DashboardLayout.tsx:232)
Card Titles (PackageCard): font-display text-[22px] font-medium leading-[1.2] (PackageCard.tsx:72)
Auth H1: font-display text-3xl sm:text-4xl font-semibold (AuthPages.tsx:196,393)
Eyebrow Labels:
Public: text-xs font-semibold text-[#C8821D] (sentence case, no uppercase on redesigned pages)
Legacy/Auth/Dashboards: text-xs font-semibold uppercase tracking-[0.18em] text-[#B47B2B] (or text-[#E9A23B] on dark emerald)
Micro Labels / Table Headers: text-[11px] or text-[10px], table headers use uppercase tracking-wider on #EDF2ED/55
2.3 Spacing, Layout Containers & Grid Tokens
Global max-width containers:
Public header/sections/footer: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
Hero overlapping search bar: max-w-5xl mx-auto px-4 sm:px-6
Navbar mega menu: max-w-6xl mx-auto px-6
About timeline: max-w-5xl mx-auto px-4 sm:px-6 lg:px-8
Auth split card / Booking detail / Error pages: max-w-6xl
Dashboard main body: max-w-[1440px] w-full mx-auto p-4 sm:p-6 lg:p-8
Dashboard sidebar width: w-[252px] expanded, w-[76px] collapsed (lg:), mobile drawer w-[264px] max-w-[82vw]
Header heights:
Utility bar (hidden md:block): h-8 (collapses to max-h-0 opacity-0 when scrollY > 40)
Main nav bar: h-16 sm:h-[70px]
Dashboard top bar: h-16
Vertical section rhythm (public): py-16 sm:py-20 to py-20 sm:py-28
Control heights:
Inputs / selects (primary forms): h-11 (44px), compact filters/menu builder h-9 or h-10
Primary submit buttons: h-12 (48px) or py-3.5 px-6
Grid gaps: Standard gap-4 (KPIs/bento), gap-6 (dashboard panels), gap-8 / gap-x-8 gap-y-12 (public package grids), gap-10–gap-16 (editorial split columns)
2.4 Border Radius Tokens
Public editorial components:
Cards, photos, panels, hero search bar: rounded-lg (8px)
Buttons, inputs, selects, icon buttons: rounded-md (6px)
Mega menu panel: rounded-xl (12px)
Printed menu sheet frame: rounded-sm (2px)
Menu thumbnails in printed sheet: rounded-sm
Wishlist heart button on PackageCard: rounded-full
Nav user avatar square: rounded-[4px]
Auth, Dashboards, Modals & Legacy Widgets:
Major cards, tables, modals, booking detail panels: rounded-3xl (24px)
KPI cards, mobile cards, dropdowns, chat widget, toasts, dialogs, timeline steps, sidebar items (some): rounded-2xl (16px)
Buttons, inputs, badges/icon boxes, sidebar nav items: rounded-xl (12px)
Compact action buttons, role switcher inner tabs, selects: rounded-lg (8px)
Status badges, counter pills, assistant launcher, suggested prompt chips: rounded-full
2.5 Shadow, Elevation & Special Utility Classes (src/index.css:42-101)
.shadow-luxury:
CSS
box-shadow: 0 1px 2px rgba(15, 61, 46, 0.04), 0 10px 28px -10px rgba(15, 61, 46, 0.09);
.shadow-luxury-lg:
CSS
box-shadow: 0 4px 14px rgba(15, 61, 46, 0.06), 0 24px 52px -16px rgba(15, 61, 46, 0.16);
Global focus-visible ring: outline: 2px solid #E9A23B; outline-offset: 2px;
.nav-underline: 1.5px high #E9A23B pseudo-element at bottom: -2px, scaleX(0) → scaleX(1) from left center, 240ms cubic-bezier(0.16, 1, 0.3, 1). Triggered by :hover or data-active="true".
.menu-leader: Dotted printed-menu leader line:
CSS
background-image: radial-gradient(circle, rgba(23, 32, 28, 0.25) 1px, transparent 1px);
background-position: bottom 5px left;
background-size: 7px 1px;
background-repeat: repeat-x;
.printed-menu-frame:
CSS
background-color: #FFFDF8;
box-shadow: inset 0 0 0 1px #D8E2D8, inset 0 0 0 7px #FFFDF8, inset 0 0 0 8px #D8E2D8;
Reduced motion (src/index.css:47-56): Disables smooth scrolling and collapses all animations/transitions to 0.01ms !important under @media (prefers-reduced-motion: reduce).
3. Shared Components (Variants, States & Source Files)
3.1 Navbar — src/components/Navbar.tsx
Positioning: fixed top-0 left-0 right-0 z-40 on / (isHome), sticky top-0 left-0 right-0 z-40 on all other public routes.
Two bars:
Slim Utility Top Bar (hidden md:block, h-8, bg-[#0A2C21] text-[#DCE6DC] text-[11px]): Left text "Dhaka, Chattogram & Sylhet · Fixed BDT menus · 0 BDT due upfront", right phone link "Concierge +880 2-9841200" + | + "Become a partner" (/contact). Collapses smoothly (max-h-0 opacity-0 overflow-hidden, duration-300) once window.scrollY > 40.
Main Bar (h-16 sm:h-[70px]):
overlayMode (isHome && !scrolled && !mobileOpen && !megaOpen): bg-gradient-to-b from-[#0A2C21]/75 via-[#0A2C21]/40 to-transparent border-b border-white/12, light wordmark and #FAF6EE nav links.
Solid mode: bg-[#FAF6EE]/96 backdrop-blur-md border-b border-[#D8E2D8] shadow-luxury, emerald wordmark and #17201C nav links.
BrandWordmark (Navbar.tsx:24-59): 24px custom cloche SVG (stroke #E9A23B in light mode / #0F3D2E in dark mode, baseline #FAF6EE / #0F3D2E, top dot #E9A23B) + Fraunces 22px Cater (semibold) + Pro (normal italic #E9A23B).
Desktop Nav (hidden md:flex gap-8 text-[14px] font-medium): Home, Catering Services (mega menu trigger with rotating ChevronDown), About, Contact. All use .nav-underline with data-active.
Category Mega Menu (AnimatePresence, y: 10 → 0, duration: 0.18, ease [0.16, 1, 0.3, 1]):
Opens on hover (onMouseEnter/onMouseLeave) or click; closes on outside click, Escape, or route change.
Panel: max-w-6xl mx-auto px-6, bg-[#FFFDF8] border border-[#D8E2D8] shadow-luxury-lg rounded-xl grid-cols-12.
Left col-span-9 p-7: header "Browse by occasion" + "View all menus" link, grid-cols-3 gap-4 showing up to 6 categories with w-16 h-12 rounded-md photo (group-hover:scale-105), category name (strips " Catering"), menu count & starting price (formatBDT).
Right col-span-3 bg-[#0F3D2E] text-[#FAF6EE] p-7: "Signature House Rule" editorial note + "Compare all packages" link.
Account / Auth Area:
Signed out (hidden md:flex gap-5): "Log in" text link + "Register" button (px-5 py-2.5 rounded-md bg-[#E9A23B] text-[#17201C] hover:bg-[#C8821D]).
Signed in (hidden md:block): toggle button (rounded-md border, translucent emerald in overlayMode or #FFFDF8 in solid mode) showing w-7 h-7 rounded-[4px] avatar or initials (bg-[#E9A23B]), first name (max-w-[100px] truncate), ChevronDown.
Dropdown (w-64 rounded-lg bg-[#FFFDF8] border border-[#D8E2D8] shadow-luxury-lg, y: 6 → 0, 0.16s): user info header, 3-column demo role switcher (customer/manager/admin inside bg-[#ECEFE9] p-1 rounded-md, active bg-[#0F3D2E] text-[#FAF6EE]), Dashboard link, Log out button (text-[#B91C1C] hover:bg-[#FEF2F2]).
Mobile Menu (md:hidden, full-screen overlay fixed inset-0 z-50 bg-[#0F3D2E] text-[#FAF6EE]):
AnimatePresence, y: -12 → 0, 0.24s ease [0.16, 1, 0.3, 1]. Locks document.body.style.overflow = 'hidden'.
Numbered (01–04 in font-mono text-xs text-[#E9A23B]/75) font-display text-3xl links with border-b border-white/10.
Active route highlighted in text-[#E9A23B].
Occasion quick links wrap row, bottom auth CTAs or 3-col role switcher + "Open Dashboard" + "Log out", concierge footer line.
3.2 Footer — src/components/Footer.tsx
Container: bg-[#0A2C21] text-[#FAF6EE] border-t border-white/10, inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12.
Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12.
lg:col-span-5: 28px cloche SVG + text-3xl CaterPro wordmark, brand paragraph (max-w-sm), "Dhaka · Chattogram · Sylhet", 3 square social icon links (w-9 h-9 rounded-md border border-white/15 hover:border-[#E9A23B] hover:text-[#E9A23B] — X, Facebook, Instagram inline SVGs).
lg:col-span-2: "Directory" heading (text-xs font-semibold text-[#E9A23B]) + 5 links.
lg:col-span-2: "Banani Desk" address, phone (tabular-nums), email, hours.
lg:col-span-3: "Seasonal Dispatches" newsletter form with bottom-border-only input (border-b border-white/30 focus-within:border-[#E9A23B]), "Join" submit button; swaps to saffron confirmation copy once subscribed.
Bottom bar (mt-14 pt-6 border-t border-white/10 flex-col sm:flex-row text-xs text-[#A8BCB0]): copyright + "Fixed BDT rates · Pay only after completion".
3.3 PackageCard — src/components/PackageCard.tsx
Unboxed editorial article (group flex flex-col h-full).
Top media: aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#ECEFE9], object-cover image (duration-700 group-hover:scale-[1.04]) with bottom scrim from-[#0A2C21]/65 via-transparent to-transparent. Fallback state renders UtensilsCrossed icon + centered name.
Wishlist button (absolute top-3.5 right-3.5 w-9 h-9 rounded-full):
Default: bg-[#0A2C21]/45 text-[#FAF6EE] backdrop-blur-sm hover:bg-[#FAF6EE] hover:text-[#0F3D2E].
Saved: bg-[#E9A23B] text-[#17201C] with filled Heart.
Overlaid bottom meta row: businessName (left, white) + {formatBDT(pricePerPerson)}/head (right, font-mono font-medium text-[#E9A23B] tabular-nums).
Unboxed text below (pt-4 flex-1):
Meta line (text-xs text-[#65726B]): category (stripped " Catering") · Min guests · course count.
Title (font-display text-[22px] font-medium leading-[1.2] line-clamp-2 group-hover/title:text-[#0F3D2E]).
Description (mt-2 text-sm text-[#43514A] line-clamp-2 flex-1).
Footer rule (mt-4 pt-3.5 border-t border-[#D8E2D8]): "Fixed BDT pricing · 0 upfront" + "View menu" link with ArrowUpRight (nudges +0.5, -0.5 on card hover).
3.4 DashboardLayout — src/components/DashboardLayout.tsx
Root: min-h-screen flex bg-[#FAF6EE] text-[#17201C].
Desktop Sidebar (hidden lg:block shrink-0 sticky top-0 h-screen border-r border-[#0A2C21]):
Width transitions (transition-[width] duration-200) between w-[252px] and w-[76px].
Inside bg-[#0F3D2E] text-[#FAF6EE]: brand mark (w-9 h-9 rounded-xl bg-[#E9A23B] text-[#0F3D2E] font-display font-bold), role subtitle (text-[10px] uppercase tracking-[0.18em]), nav links (rounded-xl px-3 py-2.5 text-sm), active state bg-[#E9A23B] text-[#0F3D2E] font-semibold shadow-sm, inactive text-[#DCE6DC] hover:bg-[#FAF6EE]/10, optional count badge (rounded-full text-[11px] font-bold), bottom "Public Marketplace" link + "Collapse Sidebar" toggle.
Mobile Drawer (lg:hidden fixed inset-0 z-50): scrim bg-[#0A2C21]/55 backdrop-blur-[1px], drawer w-[264px] max-w-[82vw] shadow-2xl.
Sticky Top Bar (h-16 bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#DCE6DC]):
Mobile menu button (lg:hidden), title (font-display text-lg sm:text-xl font-semibold) + optional subtitle (hidden sm:block text-xs text-[#68756E]).
Right controls: compact Demo Role Switcher (hidden md:flex bg-[#EDF2ED] border border-[#DCE6DC] rounded-xl p-1, active bg-[#0F3D2E] text-[#FAF6EE]), Notification bell button (w-10 h-10 rounded-xl border) with unread saffron count badge (w-4 h-4 rounded-full) and dropdown (w-[calc(100vw-2rem)] sm:w-80 rounded-2xl shadow-luxury-lg, unread items tinted bg-[#FDF3E1]/40), Avatar dropdown (w-56 rounded-2xl, includes mobile-only role switcher, Reset Demo Data, Sign Out).
Workspace Body: flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto.
3.5 SparklineKpi — src/components/SparklineKpi.tsx
Card: bg-[#FFFDF9] border border-[#DCE6DC] rounded-2xl p-5 shadow-luxury flex flex-col justify-between min-w-0.
Top row: label (text-xs font-medium text-[#68756E]) + optional trend pill (text-[11px] font-semibold text-[#0F3D2E] bg-[#EDF2ED] px-2 py-0.5 rounded-full tabular-nums).
Bottom row: value (mono ? 'font-mono text-xl sm:text-2xl' : 'font-display text-2xl sm:text-3xl', font-semibold text-[#17201C] tabular-nums), optional hint (text-[11px] text-[#68756E]), right-aligned Recharts AreaChart sparkline (w-20 h-10, default color #0F3D2E, gradient opacity 0.28 → 0, strokeWidth={2}, isAnimationActive={false}).
3.6 StatusText & Skeletons — src/components/StatusText.tsx
BookingStatusLabel (inline-block px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap):
Pending: text-[#8C5A0B] bg-[#FDF3E1]
Confirmed: text-[#1E40AF] bg-[#EFF6FF]
Preparation: text-[#6B21A8] bg-[#FAF5FF]
In Progress: text-[#0F766E] bg-[#F0FDFA]
Completed: text-[#0F3D2E] bg-[#DCE6DC]
Rejected: text-[#B91C1C] bg-[#FEF2F2]
Cancelled: text-[#525E58] bg-[#ECEFEB]
PaymentStatusLabel (same pill shape):
Unpaid / Refunded: text-[#525E58] bg-[#ECEFEB]
Awaiting Payment: text-[#8C5A0B] bg-[#FDF3E1]
Pending: text-[#1E40AF] bg-[#EFF6FF]
Paid: text-[#0F3D2E] bg-[#DCE6DC]
Failed: text-[#B91C1C] bg-[#FEF2F2]
TableSkeleton (rows=5, cols=5): rounded-2xl bg-[#FFFDF9] border border-[#DCE6DC] shadow-luxury, pulsing h-4 rounded bg-[#EDF2ED] bars.
PackageGridSkeleton (count=6): grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6, pulsing aspect-[4/3] + text/action placeholders.
3.7 ConfirmDialog — src/components/ConfirmDialog.tsx
Backdrop: fixed inset-0 z-[70] bg-[#0A2C21]/50 backdrop-blur-[2px] p-4, role="dialog" aria-modal="true".
Panel: bg-[#FFFDF9] border border-[#DCE6DC] rounded-2xl max-w-md w-full p-6 shadow-luxury-lg.
Variants: default confirm button bg-[#0F3D2E] hover:bg-[#0A2C21]; danger confirm button bg-[#B91C1C] hover:bg-[#991B1B]. Supports busy state ("Processing...", disabled:opacity-60).
Cancel button: border border-[#DCE6DC] bg-[#FAF6EE] hover:bg-[#EDF2ED] rounded-xl.
3.8 AssistantWidget — src/components/AssistantWidget.tsx
Launcher (fixed bottom-5 right-5 z-50): pill button (rounded-full px-4 py-3 bg-[#0F3D2E] hover:bg-[#0A2C21] text-[#FAF6EE] shadow-luxury-lg border border-[#E9A23B]/40 hover:scale-[1.03]).
Drawer panel (fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[560px] max-h-[82vh] bg-[#FFFDF9] border border-[#DCE6DC] rounded-2xl shadow-luxury-lg flex flex-col overflow-hidden):
Header: bg-[#0F3D2E] text-[#FAF6EE] px-5 py-4.
Message stream: bg-[#FAF6EE] px-4 py-4 space-y-4 overflow-y-auto.
User bubble: bg-[#0F3D2E] text-[#FAF6EE] rounded-2xl px-4 py-2.5 max-w-[88%].
Assistant bubble: bg-[#FFFDF9] border border-[#DCE6DC] text-[#17201C] shadow-sm.
Inline recommendation card links: rounded-xl bg-[#FFFDF9] border border-[#DCE6DC] hover:border-[#E9A23B] p-2.5, w-14 h-12 rounded-lg package image, name, BDT/guest + min guests, ArrowUpRight.
Suggested chips (shown only on initial turn): rounded-full px-3 py-1.5 text-xs bg-[#FFFDF9] border border-[#DCE6DC] text-[#0F3D2E] hover:border-[#E9A23B] hover:bg-[#FDF3E1].
Typing state: spinner Loader2 text-[#E9A23B] + "Matching packages...".
Input bar: p-3 bg-[#FFFDF9] border-t border-[#DCE6DC], input bg-[#FAF6EE] rounded-lg, send button bg-[#0F3D2E] rounded-lg disabled:opacity-45.
Hidden on /bookings/:id and /dashboard/customer/bookings/:id (App.tsx:75,86).
3.9 Toast Notifications — src/context/ToastContext.tsx
Stack container: fixed bottom-5 left-5 z-[80] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none. Max 4 visible (prev.slice(-3)), auto-dismiss after 4500ms.
Card: pointer-events-auto bg-[#FFFDF9] border border-[#DCE6DC] rounded-2xl px-4 py-3.5 shadow-luxury-lg.
Variants: success (CheckCircle2 text-[#0F3D2E]), error (AlertCircle text-[#B91C1C]), info (Info text-[#E9A23B]).
4. Image Inventory & Config (src/config/images.ts)
All 12 assets are locally generated JPGs under /src/assets/images/ (copied into dist/src/assets/ on build by vite.config.ts). Zero external image URLs exist in the codebase.
MEDIA Key	IMAGES Alias (seed.ts)	Exact Path
heroKacchi	IMAGES.hero	/src/assets/images/bd_kacchi_hero_1798291146279.jpg
holudSpread	IMAGES.family	/src/assets/images/bd_holud_spread_1798291147140.jpg
borhaniDessert	IMAGES.borhani	/src/assets/images/bd_borhani_dessert_1798291145873.jpg
chefPlating	IMAGES.chef	/src/assets/images/bd_chef_plating_1798291146051.jpg
liveGrill	IMAGES.outdoor	/src/assets/images/bd_live_grill_1798291147511.jpg
tableSetting	IMAGES.hall	/src/assets/images/bd_table_setting_1798291147599.jpg
candlelitBanquet	IMAGES.banquet	/src/assets/images/hero_catering_banquet_1798204116018.jpg
weddingFeast	IMAGES.wedding	/src/assets/images/pkg_wedding_feast_1798204115816.jpg
corporateDining	IMAGES.corporate	/src/assets/images/pkg_corporate_dining_1798204116290.jpg
birthdaySoiree	IMAGES.birthday	/src/assets/images/pkg_birthday_soiree_1798204117806.jpg
outdoorBbq	IMAGES.bbq	/src/assets/images/pkg_outdoor_bbq_1798204118287.jpg
familyGathering	IMAGES.homeFeast	/src/assets/images/pkg_family_gathering_1798204118536.jpg
PAGE_HEADERS: homeHero→heroKacchi, packagesBanner→tableSetting, aboutCollagePrimary→chefPlating, aboutCollageSecondary→holudSpread, aboutCollageDetail→borhaniDessert, contactBanner→candlelitBanquet, partnerCta→liveGrill, notFound→borhaniDessert, unauthorized→holudSpread, loginSplit→tableSetting (unused in AuthPages.tsx yet), registerSplit→heroKacchi (unused in AuthPages.tsx yet).
CATEGORY_IMAGES: wedding→tableSetting, corporate→corporateDining, birthday→birthdaySoiree, outdoor→liveGrill, family→holudSpread.
buildPackageGallery(primaryUrl): Returns up to 4 unique images from [primaryUrl, heroKacchi, chefPlating, borhaniDessert, tableSetting, liveGrill, holudSpread].
Seeded Package Covers (src/data/seed.ts): pkg_royal_dawat→hero, pkg_botanical_reception→hall, pkg_exec_summit→corporate, pkg_garden_soiree→birthday, pkg_twilight_grill→outdoor, pkg_family_table→homeFeast, pkg_classic_birthday→homeFeast, pkg_boardroom_coffee→corporate, pkg_holud_courtyard→family.
Seeded Booking Images (src/data/seed.ts): bk_1001→wedding, bk_1002→corporate, bk_1003→outdoor, bk_1004→birthday, bk_1005→family, bk_1006→hero, bk_1007→outdoor, bk_1008→wedding.
outdoorBbq (pkg_outdoor_bbq_1798204118287.jpg): Only exposed in CATERING_GALLERY_OPTIONS (CATERING_IMAGE_OPTIONS) dropdown in Manager/Admin forms.
5. Page-by-Page Specifications
5.1 Home Page — / — src/pages/HomePage.tsx
Wrapped in PublicShell (Navbar in transparent overlay mode at scroll 0). Sections in exact order:
Full-Bleed Photo Hero + Overlapping Search Bar (min-h-[78vh] sm:min-h-[82vh]):
Full-bleed PAGE_HEADERS.homeHero (scale-[1.01] object-cover), scrim from-[#0A2C21]/92 via-[#0A2C21]/45 to-[#0A2C21]/30.
Bottom-aligned copy (pt-36 pb-24 sm:pb-28 max-w-3xl), Framer Motion entry { opacity: 0, y: 18 } → { opacity: 1, y: 0 }, 0.55s ease [0.16, 1, 0.3, 1].
Eyebrow, Fraunces H1 ("Feasts worthy of the occasion." with italic saffron "occasion."), description, two CTAs: saffron primary (Explore Catering Services → /packages) + outlined white secondary (Become a Partner Kitchen → /contact).
Overlapping form (max-w-5xl -mt-12 sm:-mt-14 bg-[#FFFDF8] border border-[#D8E2D8] rounded-lg shadow-luxury-lg p-3 sm:p-4): grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end — Occasion (col-span-4), Event Date (col-span-3), Guests (col-span-2), Submit (col-span-3, bg-[#0F3D2E]). Navigates to /packages?category=&guests=&date=.
Featured Packages (pt-20 sm:pt-24 pb-16 sm:pb-24):
Split header (lg:grid-cols-12 pb-8 mb-12 border-b border-[#D8E2D8]): left col-span-7 eyebrow + H2; right col-span-5 note + "All X menus" link.
Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-stretch rendering up to 6 PackageCard items.
Animation: whileInView { opacity: 0, y: 16 } → { opacity: 1, y: 0 }, viewport={{ once: true, amount: 0.15 }}, duration: 0.4, staggered delay: (idx % 3) * 0.06.
Bento Categories (pb-20 sm:pb-28):
Header flex row + Explore catalog link.
Asymmetric mosaic: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 lg:h-[560px]. First tile (wedding) spans lg:col-span-2 lg:row-span-2 with text-3xl sm:text-4xl title + description; remaining 4 tiles (corporate, birthday, outdoor, family) are 1×1 with text-xl sm:text-2xl. Uses CATEGORY_IMAGES.*, dark bottom gradient scrim from-[#0A2C21]/90 via-[#0A2C21]/30 to-transparent, hover scale-[1.05] (700ms).
Photo-Based How It Works (bg-[#FFFDF8] border-y border-[#D8E2D8] py-20 sm:py-24):
Split header (lg:grid-cols-12), then grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8.
4 unboxed plates with aspect-[4/3] rounded-lg photo (chefPlating, tableSetting, holudSpread, borhaniDessert), mono number 01–04 (text-[#C8821D]), Fraunces text-xl title, body copy.
Animation: whileInView y: 16 → 0, duration: 0.4, delay: idx * 0.06.
Story-Style Why Choose Us (bg-[#0F3D2E] text-[#FAF6EE] py-20 sm:py-28):
lg:grid-cols-12 gap-12 lg:gap-16 items-stretch: left col-span-5 full-height MEDIA.borhaniDessert still-life (min-h-[380px] rounded-lg) with bottom gradient caption; right col-span-7 manifesto headline (italic saffron highlight) + 4 hairline-divided rows (divide-y divide-white/15 border-y border-white/15), each grid-cols-12 (mono number 01–04 | title sm:col-span-5 | description sm:col-span-7).
Testimonials — Broadsheet Quotes (py-20 sm:py-24):
lg:grid-cols-12 gap-10 lg:gap-12 border-t border-[#D8E2D8] pt-10.
Left col-span-7: featured pull quote (reviews[0], font-display text-2xl sm:text-3xl, right hairline border on lg:). Right col-span-5: stacked reviews.slice(1, 3) divided by border-[#D8E2D8].
Partner CTA Band (relative bg-[#0A2C21] text-[#FAF6EE]):
Full-bleed PAGE_HEADERS.partnerCta (opacity-55), horizontal scrim from-[#0A2C21]/92 via-[#0A2C21]/78 to-[#0A2C21]/45, py-20 sm:py-24, max-w-2xl text + saffron "Apply as a Partner" (/contact) and white-outlined "Read Our Standards" (/about).
5.2 Packages Catalog — /packages — src/pages/PackagesPage.tsx
Supports embedded?: boolean (hides page header & outer padding when rendered inside Customer Dashboard Explore tab).
Photo Page Header (non-embedded): bg-[#0A2C21], PAGE_HEADERS.packagesBanner (opacity-55), gradient from-[#0A2C21]/92 via-[#0A2C21]/60 to-[#0A2C21]/45, pt-20 pb-16 sm:pt-24 sm:pb-20. Eyebrow + dynamic active category H1 + right-aligned blurb.
Main Grid (lg:grid-cols-12 gap-10 lg:gap-12 items-start py-12 sm:py-16):
Desktop Sidebar (hidden lg:block lg:col-span-3 sticky top-28): Search input (#pkg-search, h-10 rounded-md), hairline-separated Occasion list (active item underlined with #E9A23B), Price per guest range slider (300–2000, step 50, accent-[#0F3D2E]) + min/max numeric boxes (h-9), Guest count input, conditional "Clear all filters" red link.
Mobile Filter Drawer (lg:hidden fixed inset-0 z-50): Right-sliding panel w-80 max-w-[88vw] bg-[#FAF6EE] p-6 with "Show X Results" footer button.
Results (lg:col-span-9 space-y-8): Toolbar (border-b border-[#D8E2D8] pb-4) with mobile Filters trigger, count label, Sort select (featured, price_asc, price_desc, newest); PackageCard grid (grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-12), empty state panel (bg-[#FFFDF8] border border-[#D8E2D8] rounded-lg py-20), pagination (PAGE_SIZE = 6).
5.3 Package Details — /packages/:id — src/pages/PackageDetailPage.tsx
Container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 space-y-12.
Top Row: Back link (/packages) + Save Menu toggle button (rounded-md border, saffron fill when saved).
Interactive Gallery (lg:grid-cols-12 gap-3.5):
Main stage lg:col-span-9 aspect-[16/10] lg:h-[490px] rounded-lg overflow-hidden.
Thumbnail strip lg:col-span-3 grid grid-cols-4 lg:grid-cols-1 gap-3.5; active thumb uses ring-2 ring-[#0F3D2E] ring-offset-2 ring-offset-[#FAF6EE], inactive opacity-75 hover:opacity-100. Uses buildPackageGallery(pkg.imageUrl).
Two-Column Detail + Booking (lg:grid-cols-12 gap-12 items-start):
Left (lg:col-span-7 space-y-14):
Editorial Title Block (meta, text-3xl sm:text-5xl H1, description, hairline-topped "Included setup").
Printed Restaurant Menu Sheet (.printed-menu-frame p-7 sm:p-12 rounded-sm): Centered header (Menu Tasting Card), courses grouped in fixed order (Appetizer, Main Course, Side Dish, Dessert, Beverage), each with mono index + italic Fraunces course heading + horizontal hairline; dish rows have optional hidden sm:block w-14 h-14 rounded-sm thumbnail, dish name, .menu-leader dotted line, "Included", description.
Verified Partner Kitchen Card (bg-[#0F3D2E] text-[#FAF6EE] rounded-lg overflow-hidden grid sm:grid-cols-12): sm:col-span-5 photo (MEDIA.chefPlating), sm:col-span-7 info with ShieldCheck, address, phone.
Guest Notes / Reviews: Hairline-divided quote list (rendered when pkgReviews.length > 0).
Right Sticky Booking Card (lg:col-span-5 lg:sticky lg:top-28):
bg-[#FFFDF8] border border-[#D8E2D8] rounded-lg p-6 sm:p-7 shadow-luxury-lg.
Header: font-mono text-2xl font-semibold text-[#0F3D2E] rate + min guests.
Form: Event type, 2-col Event date + Serving time, Guest count, Venue/neighborhood, Special requests textarea.
Live total block (border-t border-[#D8E2D8]): rate × guests + Total upon completion (font-mono text-lg).
Submit button: h-12 w-full rounded-md bg-[#0F3D2E] hover:bg-[#0A2C21] text-[#FAF6EE].
5.4 About Page — /about — src/pages/AboutPage.tsx
Story Intro + 3-Photo Collage (max-w-7xl pt-16 sm:pt-20 pb-20 sm:pb-24):
lg:grid-cols-12 gap-12 lg:gap-14 items-center.
Left col-span-5 (Framer Motion y: 16 → 0, 0.45s): eyebrow, H1 ("hospitality." italic), body, two buttons (Explore Packages filled emerald, Partner With Us outlined).
Right col-span-7 (y: 20 → 0, 0.5s, delay: 0.08): grid-cols-12 gap-4 items-end: col-span-7 aspect-[4/3] (aboutCollagePrimary / chefPlating), col-span-5 aspect-[3/4] (aboutCollageDetail / borhaniDessert), col-span-8 col-start-3 aspect-[16/9] -mt-2 (aboutCollageSecondary / holudSpread).
Timeline (bg-[#0F3D2E] text-[#FAF6EE] py-20 sm:py-24): max-w-5xl, 4 hairline-divided rows (2019, 2021, 2023, 2026), sm:col-span-2 mono saffron year + sm:col-span-10 split title/desc.
Flagship Partner Houses (max-w-7xl py-20 sm:py-24): md:grid-cols-3 gap-8 unboxed photo cards (MEDIA.weddingFeast, MEDIA.corporateDining, MEDIA.liveGrill) with aspect-[4/3] rounded-lg, hover scale-[1.04].
5.5 Contact Page — /contact — src/pages/ContactPage.tsx
Photo Header Band: bg-[#0A2C21], PAGE_HEADERS.contactBanner (opacity-50), gradient from-[#0A2C21]/92 via-[#0A2C21]/60 to-[#0A2C21]/45.
Two-Column Layout (max-w-7xl py-16 sm:py-20 grid lg:grid-cols-12 gap-12 lg:gap-14 items-start):
Form Card (lg:col-span-7 bg-[#FFFDF8] border border-[#D8E2D8] rounded-lg p-7 sm:p-10 shadow-luxury, motion y: 14 → 0, 0.4s): 2-col Name/Email, Topic select, Message textarea (rows=5), validation error banner (bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]), emerald submit button (h-12). Success state swaps form for centered CheckCircle2 confirmation + "Send another message".
Details + Location Panel (lg:col-span-5 space-y-8, motion delay: 0.08): 4 hairline-divided contact rows + dark emerald card (bg-[#0F3D2E] rounded-lg overflow-hidden) featuring a h-52 bg-[#0A2C21] minimal inline SVG road grid (#DCE6DC, saffron route #E9A23B, park block #17523E, pin ring) with coordinates 23.7937° N, 90.4066° E (font-mono text-[#E9A23B]) and tasting studio note.
5.6 Error Pages — /unauthorized & Fallback 404 — src/pages/ErrorPages.tsx
Both: max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid md:grid-cols-12 gap-10 lg:gap-14 items-center.
404 (NotFoundPage): aspect-[4/5] sm:aspect-[4/3] md:aspect-[4/5] rounded-lg photo (PAGE_HEADERS.notFound / borhaniDessert), mono code 404 · Page not found, H1 "The kacchi finished before you arrived.", emerald Back home + outlined Browse menus.
403 (UnauthorizedPage): aspect-[4/3] rounded-lg photo (PAGE_HEADERS.unauthorized / holudSpread), mono code 403 · Reserved area, H1 "You've wandered into the wrong dining hall.", 3-column role jump buttons (customer/manager/admin), Return to homepage link.
5.7 Auth Pages — /login & /register — src/pages/AuthPages.tsx
(Uses legacy rounded-3xl / #FFFDF9 / #DCE6DC dialect — Batch 2 redesign not yet applied)
Wrapper: min-h-[calc(100vh-4.5rem)] pt-20 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-[#FAF6EE].
Split Card (max-w-6xl bg-[#FFFDF9] border border-[#DCE6DC] rounded-3xl overflow-hidden shadow-luxury-lg, motion y: 16 → 0, 0.4s):
Login grid: lg:grid-cols-[1.08fr_1fr]. Register grid: lg:grid-cols-[1.02fr_1.08fr].
Left Visual Panel (hidden lg:flex bg-[#0F3D2E] p-12 min-h-[680px] flex-col justify-between):
Background image (opacity-55): currently IMAGES.hero (Login) and IMAGES.wedding (Register). Gradient from-[#0A2C21] via-[#0F3D2E]/70 to-[#0F3D2E]/45.
Top: w-10 h-10 rounded-xl bg-[#E9A23B] wordmark + eyebrow badge (Sparkles).
Bottom: text-4xl xl:text-[42px] Fraunces heading with italic saffron accent, 3-col stat bar (140+ Events Served, 0 BDT Advance Due, 4.9/5 Host Rating), footer verification line.
Right Form Panel (p-7 sm:p-10 lg:p-12):
Login: Eyebrow, H1 "Sign in to CaterPro", Continue with Google (h-11 rounded-xl border border-[#DCE6DC] bg-[#FAF6EE] + inline 4-color GoogleMark SVG), hairline "or sign in with email", Email + Password (with Eye/EyeOff toggle), error box, submit (h-12 bg-[#0F3D2E] rounded-xl), Quick Portfolio Preview 3-col role switcher box (bg-[#EDF2ED]/75 rounded-2xl), link to /register.
Register: Same Google CTA + divider, Profile Photo URL live preview card (w-16 h-16 rounded-2xl bg-[#0F3D2E] initials/image + URL input + 4 preset chips: Emerald Leaf→wedding, Evening Table→hero, Garden Grill→outdoor, Artisan Plate→birthday), 2-col Name/Email, 2-col Phone/City, 2-col Password (with 4-tier strength bar: Weak #B91C1C 25%, Fair #E9A23B 50%, Good #0F766E 75%, Strong #0F3D2E 100%) / Confirm Password (inline Check match indicator), no role selector, emerald submit (h-12), link to /login.
5.8 Booking Detail Page — /bookings/:id & /dashboard/customer/bookings/:id — src/pages/BookingDetailPage.tsx
Root: bg-[#FAF6EE] min-h-screen pt-24 pb-20, inner max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6.
Sections in order:
Header Bar: Back link to role dashboard, H1 package name + mono reference badge (bg-[#EDF2ED] text-[#0F3D2E] rounded-lg), caterer subtitle; right side has BookingStatusLabel, PaymentStatusLabel, and PDF Quote button (downloadQuotationPDF).
Conditional Issue Banner: Red alert card (bg-[#FEF2F2] border-[#FECACA] text-[#991B1B] rounded-2xl p-4) if booking.issueReported.
Event Lifecycle Timeline (bg-[#FFFDF9] border-[#DCE6DC] rounded-3xl p-6 shadow-luxury): 5-step grid (grid-cols-2 sm:grid-cols-5 gap-3: Pending, Confirmed, Preparation, In Progress, Completed). Done = bg-[#0F3D2E] text-[#FAF6EE] + saffron Check; Active = bg-[#FDF3E1] border-[#E9A23B] text-[#17201C] + Clock; Upcoming = bg-[#FAF6EE] border-[#DCE6DC] text-[#68756E]. Cancelled/Rejected shows neutral banner.
Main 2-Col Split (grid lg:grid-cols-[1.35fr_0.9fr] gap-6 items-start):
Left (space-y-6):
Hero image card (aspect-[16/8] object-cover using booking.packageImage) + 2-col specs grid (Date & Time, Guests, Venue, Event Type with w-9 h-9 rounded-xl bg-[#EDF2ED] icons) + optional Special Requirements box.
Locked Menu Snapshot card (grid sm:grid-cols-2 gap-3.5, each row p-3 rounded-2xl bg-[#FAF6EE] border with w-14 h-14 rounded-xl photo).
Guest Review card (shown only when Completed && Paid): star rating picker (1–5 filled #E9A23B) + textarea for customer, or displayed saved review.
Activity Timeline card (<ol> with w-2 h-2 rounded-full bg-[#0F3D2E] bullets).
Right Sticky Column (lg:sticky lg:top-24 space-y-5):
Dark emerald Price Breakdown card (bg-[#0F3D2E] text-[#FAF6EE] rounded-3xl p-6 shadow-luxury-lg border border-[#E9A23B]/20): Rate, Guests, Upfront Deposit (0 BDT), Total Due (font-mono text-2xl font-bold), optional TXN chip (bg-[#0A2C21]).
Role-gated action buttons: Customer Cancel Pending Request (Pending only → ConfirmDialog), Customer Pay {amount} (Completed & unpaid → Payment Modal), Manager Accept/Decline (Pending), Manager sequential advancement (Start Preparation / Mark In Progress / Mark Event Completed), Report an Issue modal trigger.
Host Contact card (bg-[#FFFDF9] rounded-3xl p-5).
Modals (fixed inset-0 z-[70]):
Simulated Payment Modal (max-w-md rounded-3xl): 4 gateway buttons (SSLCommerz Card, bKash Gateway, Nagad Express, Stripe Card, selected bg-[#0F3D2E] text-[#FAF6EE]), demo failure checkbox, saffron confirm button.
Report Issue Modal (max-w-md rounded-3xl): textarea + Cancel / Flag for Admin.
5.9 Customer Dashboard — /dashboard/customer/* — src/pages/CustomerDashboard.tsx
Uses DashboardLayout. Sidebar items: Overview, Explore Packages, My Bookings (badge = Completed unpaid count), Payments, Saved Wishlist (badge = saved count), Profile.
overview: 4-col KPI row (grid sm:grid-cols-2 xl:grid-cols-4 gap-4: Active Bookings, Total Settled mono, Awaiting Settlement mono #E9A23B, Saved Shortlist #5F8573); grid lg:grid-cols-[1.45fr_0.95fr] gap-6 with Recharts AreaChart (h-60, #0F3D2E gradient) + dark emerald Action Card (bg-[#0F3D2E] rounded-3xl p-6); Recent Bookings (4 rows, desktop table / mobile cards).
explore: Embeds <PackagesPage embedded />.
bookings: Search input + Status select filter bar, desktop table (hidden md:block bg-[#FFFDF9] rounded-3xl) / mobile stacked cards (md:hidden space-y-3), Cancel action (only Pending, opens ConfirmDialog) & Pay Now / Details button.
payments: Desktop transaction table / mobile cards (TXN ID font-mono, Booking, Method, Amount font-mono, PaymentStatusLabel, Date).
wishlist: Empty state card or grid sm:grid-cols-2 lg:grid-cols-3 gap-6 of PackageCard.
profile: max-w-2xl bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 form with w-16 h-16 rounded-2xl avatar/initials preview + optional Avatar URL input (placeholder="https://..."), Save button.
5.10 Manager Dashboard — /dashboard/manager/* — src/pages/ManagerDashboard.tsx
Uses DashboardLayout. Sidebar items: Overview, My Packages, Booking Requests (badge = pending count), Events Schedule, Payments & Revenue, Business Profile.
overview: 4-col KPI row (Revenue Collected mono, Awaiting Payment mono #E9A23B, Pending Requests #B47B2B, Published Packages #5F8573); grid lg:grid-cols-3 gap-6 (lg:col-span-2 Monthly Revenue AreaChart h-64 + Status Mix PieChart donut innerRadius=52 outerRadius=78 paddingAngle=3 with CHART_COLORS = ['#0F3D2E', '#E9A23B', '#5F8573', '#2A6B56', '#B47B2B']); bottom full-width Events Volume BarChart (h-52, #E9A23B bars with radius={[8,8,0,0]}).
packages: Header with New Package button (bg-[#0F3D2E] rounded-xl), grid md:grid-cols-2 xl:grid-cols-3 gap-6 cards (aspect-[16/10] photo, Available/Hidden badge, Edit & Delete icon buttons).
Package CRUD Modal (max-w-3xl rounded-3xl, scrollable overlay): Cover Photo select (CATERING_IMAGE_OPTIONS), fields for Name/Category/Price/Min Guests/Description, embedded Menu Items Builder (bg-[#EDF2ED]/70 border border-[#DCE6DC] rounded-2xl p-4 sm:p-5) with add/remove dish rows (name, food category, description, photo select), visibility checkbox, Save/Publish.
bookings: Pending request cards (flex-col lg:flex-row lg:items-center justify-between) with Accept Request (bg-[#0F3D2E]), Reject, and Details.
events: Header rule note (explicitly no manual "Mark Paid" button) + List/Calendar segmented toggle (rounded-xl border p-1). Calendar groups by eventDate (grid sm:grid-cols-2 lg:grid-cols-3 gap-4); List renders desktop table / mobile cards with sequential step buttons (Move to Preparation, Start In Progress, Complete Event).
payments: 3-col KPI row + desktop transactions table / mobile cards.
profile: max-w-2xl personal & business profile form (Manager Name, Business Name, Specialty, Business Phone, Kitchen Address, About).
5.11 Admin Dashboard — /dashboard/admin/* — src/pages/AdminDashboard.tsx
Uses DashboardLayout. Sidebar items: Overview, Managers, Customers & Roles, Packages, Categories, All Bookings (badge = flagged issue count), Transactions.
overview: 4-col KPI row (Total GMV Settled mono, Uncollected Balance mono #E9A23B, Active Partners #5F8573, Flagged Issues #B91C1C); grid lg:grid-cols-3 gap-6 (lg:col-span-2 GMV AreaChart h-64 + Booking Statuses PieChart donut innerRadius=50 outerRadius=78 with DONUT_COLORS = ['#0F3D2E', '#E9A23B', '#5F8573', '#2A6B56', '#B47B2B']); bottom full-width BarChart by partner (h-56, #E9A23B bars).
managers: Add Partner Manager button (opens max-w-md modal) + grid md:grid-cols-2 lg:grid-cols-3 gap-5 cards with Active/Suspended status badge and Deactivate/Activate toggle button.
customers: Search bar + desktop table / mobile cards with inline <select> role switcher (customer/manager/admin).
packages: grid md:grid-cols-2 xl:grid-cols-3 gap-5 cards (aspect-[16/9] photo, Featured pill) with Feature, Hide/Show, and Delete icon button.
categories: New Category button (opens max-w-md modal with CATERING_IMAGE_OPTIONS) + grid sm:grid-cols-2 lg:grid-cols-3 gap-5 cards (aspect-[16/9], pkg count pill, Edit/Delete with ConfirmDialog).
bookings: Filter bar (search + status select + Issues Only red toggle pill), desktop table / mobile cards; flagged rows tinted bg-[#FEF2F2]/35 with AlertTriangle text-[#B91C1C] and Resolve action.
transactions: Status filter select + uncollected balance summary + desktop table / mobile cards.
6. Motion & Responsive Breakpoints Summary
Breakpoints (Tailwind defaults): sm: 640px, md: 768px, lg: 1024px, xl: 1280px.
Table → Card switch: Every dashboard table uses hidden md:block for <table> and md:hidden space-y-3 for stacked mobile cards.
Sidebar / Filter collapse: Dashboard sidebar collapses to mobile drawer below lg:; Packages filter sidebar collapses to right drawer below lg:; Navbar links/mega menu collapse to full-screen emerald menu below md:.
Framer Motion animations:
Navbar.tsx: Mega menu dropdown (opacity 0→1, y 10→0, 0.18s), account dropdown (y 6→0, 0.16s), mobile menu (y -12→0, 0.24s), ease [0.16, 1, 0.3, 1].
HomePage.tsx: Hero copy mount (y 18→0, 0.55s), Featured cards whileInView (y 16→0, 0.4s, stagger (idx % 3) * 0.06), How It Works plates whileInView (y 16→0, 0.4s, stagger idx * 0.06).
AboutPage.tsx: Intro copy (y 16→0, 0.45s), 3-photo collage (y 20→0, 0.5s, delay 0.08).
ContactPage.tsx: Form card (y 14→0, 0.4s), details aside (y 14→0, 0.45s, delay 0.08).
AuthPages.tsx: Split card mount (y 16→0, 0.4s).
CSS Hover/Transition utilities:
Image zoom on hover: duration-700 ease-out group-hover:scale-[1.04] (PackageCard, AboutPage), group-hover:scale-[1.05] (HomePage bento), duration-300 group-hover:scale-105 (Navbar mega menu).
Editorial link underline: .nav-underline (240ms cubic-bezier(0.16, 1, 0.3, 1)).
Navbar scroll state: transition-all duration-300.
Skeleton pulse: Tailwind animate-pulse.
Assistant launcher hover: hover:scale-[1.03].
Password strength bar: transition-all duration-300.
7. Exact Source File Index
File	Responsibility
index.html	Meta tags, Google Fonts (Fraunces, IBM Plex Mono, Plus Jakarta Sans), body defaults
src/index.css	Tailwind @theme tokens, base typography, .shadow-luxury*, .nav-underline, .menu-leader, .printed-menu-frame, reduced motion
src/App.tsx	Route mapping, PublicShell, ProtectedRoute, AssistantWidget gating
src/config/images.ts	Single source of truth: MEDIA, PAGE_HEADERS, CATEGORY_IMAGES, CATERING_GALLERY_OPTIONS, buildPackageGallery
src/data/seed.ts	IMAGES aliases, seeded users/categories/packages/bookings/transactions/reviews/notifications, SPARKLINE_SERIES
src/lib/format.ts	formatBDT, formatDate, formatDateTime, getInitials, dashboardPathForRole, CATERING_IMAGE_OPTIONS, HERO_BANNER_IMAGE
src/context/ToastContext.tsx	Toast provider, stack styling, 3 variants (success, error, info)
src/components/Navbar.tsx	Slim utility bar, transparent/solid main bar, wordmark SVG, category mega menu, account dropdown, full-screen mobile menu
src/components/Footer.tsx	Brand column, social SVGs, directory/contact columns, newsletter underline form, copyright bar
src/components/PackageCard.tsx	Unboxed image-led catering card with wishlist toggle and BDT overlay
src/components/DashboardLayout.tsx	Collapsible emerald sidebar, mobile drawer, sticky top bar, role switcher, notifications, profile menu
src/components/SparklineKpi.tsx	KPI card with Recharts area sparkline
src/components/StatusText.tsx	BookingStatusLabel, PaymentStatusLabel, TableSkeleton, PackageGridSkeleton
src/components/ConfirmDialog.tsx	Accessible confirmation modal (default & danger variants)
src/components/AssistantWidget.tsx	Floating local-match chat concierge with suggested chips and package recommendation cards
src/pages/HomePage.tsx	Full-bleed hero + search bar, featured grid, bento categories, photo How It Works, emerald Why Us, broadsheet quotes, partner CTA
src/pages/PackagesPage.tsx	Photo banner, sticky/drawer filters, sort, grid, pagination (PAGE_SIZE = 6), embedded mode
src/pages/PackageDetailPage.tsx	Interactive 4-image gallery, printed menu sheet, partner card, reviews, sticky live-total booking form
src/pages/AboutPage.tsx	Asymmetric 3-photo collage, emerald timeline, flagship houses grid
src/pages/ContactPage.tsx	Photo header, validated inquiry form, contact list, custom SVG map panel
src/pages/ErrorPages.tsx	Editorial photo 404 & 403 Unauthorized with role switcher
src/pages/AuthPages.tsx	Split-screen Login & Register, Google mark, password strength meter, avatar presets & preview, demo role shortcuts
src/pages/BookingDetailPage.tsx	5-step lifecycle timeline, specs, locked menu snapshot, PDF quote, review form, sticky price card, payment & issue modals
src/pages/CustomerDashboard.tsx	Overview (KPIs + AreaChart), embedded Explore, Bookings, Payments, Wishlist, Profile
src/pages/ManagerDashboard.tsx	Overview (KPIs + Area/Pie/Bar charts), Package CRUD + menu builder modal, Requests, Events (List/Calendar), Payments, Profile
src/pages/AdminDashboard.tsx