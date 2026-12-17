# Project memory

## Product intent & audience

- Multi-page site for **Tulsi's Home Kitchen** (rebranded from "Tulsi Gruh Udhyog"), a homemade Gujarati food brand from Nadiad, Gujarat. Home `/` + Shop `/shop` pages.
- Products sold **uncooked** — customers fry at home; communicated throughout.
- Three products: Ready-to-fry Potato Chips (Bestseller), Potato Katri (Traditional), Sabudana Chakri (Fasting Special) — each in 250g / 500g / 1kg weight options.
- Ordering via WhatsApp / phone; **Cash on Delivery only**; free delivery in Nadiad city only.
- Audience: local Gujarati-speaking customers; bilingual (Gujarati headlines + English support text).

## Brand personality & voice

- Warm, traditional, homestyle, premium — not corporate.
- Gujarati-first headlines, English clarity beneath; honest, family-oriented tone.
- Strict authenticity rule: **never invent** prices, weights of contents, ingredients, nutrition, FSSAI, testimonials, or awards. Use "Price to be updated".

## Visual design & UX direction

- Palette: ivory `#FFF8E7`, forest green `#1A4D2E`, turmeric `#E8A020`, terracotta `#C65D3B`. No purple/blue gradients.
- Fonts: serif headings + sans-serif English body; Gujarati via 'Noto Serif Gujarati' / 'Noto Sans Gujarati' (loaded in index.html).
- **Logo**: custom deep-green circular badge with turmeric cooking pot, steam, and leaf garnish, shown beside the brand name in navbar/footer.
- Lucide icons only (no emojis); rounded cards, soft shadows.
- Product imagery: real free stock photos (chips with dip, katri on plate, papad-style chakri) on cards and modals.
- Fully responsive: 360px / 768px / 1280px; no horizontal scroll.
- **Mobile bottom tab bar** (fixed, phones only, hidden on desktop): Home, Shop, Cart (badge shows item count), Contact. Body padding prevents footer overlap.
- Home section order: announcement bar → navbar → hero → featured products → why-choose-us → delivery info → FAQ → contact CTA → footer. Hero: Gujarati headline + English line only (second Gujarati line removed per user).
- Navbar is route-aware: Home `/`, Shop `/shop`, About scrolls to Why-Choose-Us, Contact scrolls to contact section; active page highlighted; logo → home.
- Shop page: "Our Homemade Specials" + uncooked/free-delivery subtext; 3-card grid with photo, name, weight selector, "Price to be updated", View Details + Order on WhatsApp (pre-filled message includes chosen weight).
- Product details as a **modal** (badge, photo, description, weight selection, fry-at-home note, price notice, WhatsApp/call buttons); closes via X, overlay, Escape.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind; JSX, hooks, lucide-react; no extra UI packages; `@/` alias (per `.bolt/prompt`).
- react-router-dom for routing; shared products data module (3 items) used by Home, Shop, and modal.
- Cart feature added: cart context/state; weight choice is part of cart line item; cart drawer opens from mobile tab bar Cart tab.
- Homepage product cards/CTAs now navigate to Shop; "View Product" deep-links to Shop and auto-opens that product's modal; added "View All Products" button under grid.
- Order emails via Web3Forms — access key placeholder pending user activation; call-us fallback shows until then (never hardcode keys).
- Contacts exact: WhatsApp `wa.me/919427082805`, phone display `+91 94270 82805` (`tel:+919427082805`), email `hetdavegames@gmail.com`, location Nadiad, Gujarat.
- Build + typecheck verified passing after these changes.

## Open questions & assumptions

- Prices pending → "Price to be updated" everywhere; per-weight pricing undefined.
- About has no dedicated page — scroll link to Why-Choose-Us.
- Product detail remains a modal, not a route; may become a page later.
- Delivery outside Nadiad: paid, details by phone — rates undefined.
- Web3Forms access key pending user setup.
- Cart checkout flow beyond Web3Forms/call fallback not yet defined (e.g., real cart page vs drawer).