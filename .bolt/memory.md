# Project memory

## Product intent & audience

- Multi-page site for **Tulsi Gruh Udhyog**, a homemade Gujarati food brand from Nadiad, Gujarat. Homepage (unchanged) + new Shop page with product details.
- Products sold **uncooked** — customers fry at home; must be communicated everywhere.
- Three products only: Ready-to-fry Potato Chips (badge "Bestseller"), Potato Katri ("Traditional"), Sabudana Chakri ("Fasting Special").
- Ordering via WhatsApp / phone; **Cash on Delivery only**; free delivery in Nadiad city only.
- Audience: local Gujarati-speaking customers; bilingual (Gujarati headlines + English support text).

## Brand personality & voice

- Warm, traditional, homestyle, premium — not corporate.
- Gujarati-first headlines, English clarity beneath; honest, family-oriented tone.
- Strict authenticity rule: **never invent** prices, weights, ingredients, nutrition, FSSAI, testimonials, or awards. Use "Price to be updated".

## Visual design & UX direction

- Palette: ivory `#FFF8E7`, forest green `#1A4D2E`, turmeric `#E8A020`, terracotta `#C65D3B`. No purple/blue gradients.
- Fonts: serif headings + sans-serif English body; Gujarati via 'Noto Serif Gujarati' (headlines) and 'Noto Sans Gujarati' (paragraphs), loaded in index.html.
- Rounded cards, soft shadows, Lucide icons only (no emojis), no external images — CSS gradients/patterns on product cards.
- Fully responsive: 360px / 768px / 1280px; no horizontal scroll.
- Home section order (fixed): announcement bar → navbar → hero → featured products → why-choose-us → delivery info → FAQ (accordion) → green contact CTA → footer.
- **One navbar**, now route-aware: Home `/`, Shop `/shop`, About scrolls to Why-Choose-Us on Home, Contact scrolls to contact section on Home; logo → home; active page highlighted.
- Shop page: heading "Our Homemade Specials" + uncooked/free-delivery subtext; 3-card grid with name, one-line description, "Price to be updated", "View Details" + "Order on WhatsApp" (pre-filled message "Hi, I want to order [Product Name]").
- Product details open as a **modal** (not a separate page): badge, description, fry-at-home note, price notice, WhatsApp/call order buttons; closes via X, overlay click, or Escape.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind; JSX, hooks, lucide-react; no extra UI packages (per `.bolt/prompt`). `@/` alias for imports (per `.bolt/prompt`).
- Added react-router-dom for Phase 2 routing; homepage, navbar styling, footer, colors, fonts left untouched per user instruction.
- Shared products data module (3 items) used by Home, Shop, and modal.
- Contacts exact: WhatsApp `wa.me/919427082805`, phone display `+91 94270 82805` (`tel:+919427082805`), email `hetdavegames@gmail.com`, location Nadiad, Gujarat.
- Build + typecheck verified passing after Phase 2.

## Open questions & assumptions

- Prices pending → "Price to be updated" everywhere; weights/ingredients not defined.
- About has no dedicated page — it's a scroll link to Why-Choose-Us for now.
- Product detail is a modal, not a route — may become a dedicated page later if needed.
- Delivery outside Nadiad: paid, details by phone — rates undefined.
- No real product imagery yet; CSS patterns remain stand-ins.