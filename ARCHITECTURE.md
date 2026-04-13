# Amore Creations — Site Rebuild Architecture

## Overview
Showcase website for Amore Creations — a personalized gifts brand run by family. Warm, loving, grandmother aesthetic. Must look beautiful on iPad/tablet, phone, and desktop.

## Tech Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS v4 (via @tailwindcss/vite plugin)
- React Router
- Lucide React (icons)
- Framer Motion (subtle animations)
- Deploy: Netlify (static dist/)

## Design Direction
- WARM, not corporate. Think Etsy premium seller meets family bakery.
- Soft pinks, warm whites, rose gold accents
- Rounded corners everywhere — soft, inviting shapes
- Elegant script/serif headings (use Google Font: Playfair Display for headings, Inter for body)
- Large product images with generous whitespace
- Subtle parallax and fade-in animations
- Hearts and love motifs as subtle decorative accents
- iPad-first responsive — grid layouts that look perfect at tablet widths

## Color Palette
- Background: #FFF9F5 (warm cream)
- Surface: #FFFFFF
- Primary Pink: #E8A0BF
- Deep Rose: #C75B7A
- Rose Gold: #D4A373
- Text Dark: #2D2D2D
- Text Light: #6B6B6B
- Accent: #F5E6CC (warm beige)
- Heart Red: #E85D75

## Font
- Headings: 'Playfair Display', serif (from Google Fonts)
- Body: 'Inter', system-ui, sans-serif
- Add Google Fonts link in index.html

## Pages

### / — Home (Single Page Showcase)
This is a SINGLE PAGE site with sections. No multi-page routing needed — all content on one scrolling page with a nav that smooth-scrolls to sections.

#### Nav (sticky, semi-transparent warm white)
- Logo: "Amore Creations" in script + 💗
- Links: Shop, Cards, Apparel, Treats, Gift Cards, Contact
- All links smooth-scroll to sections on the same page

#### Hero Section
- Full-width image: img-5.jpg (pink watercolor splash) as background
- Overlaid: "Put a Little Love in Your Cart" in elegant script
- Subtitle: "Express yourself with our customizable everyday items and special occasion gifts"
- CTA: "Shop Now" button (deep rose, pill-shaped)
- Three badges below: "Made with Love 💗" · "One-of-a-Kind ✨" · "Quality Materials 🌟"

#### Featured Products / Cards Section (id="cards")
- Heading: "Celebrate with Custom Cards"
- Subtitle: "Whether it's a birthday, anniversary, or just because — our cards are designed with love and care"
- Grid of 3 cards:
  - img-3.jpg — Thanks card (lifestyle)
  - img-6.jpg — Pet sympathy cards
  - img-7.jpg — Mother's Day card (lifestyle)

#### Pet Section
- Heading: "Celebrate Your Beloved Companion"
- Subtitle: "Custom cards and accessories designed to capture the unique personalities of our animal companions"
- img-1.jpg — Dog with bandana (hero image for section)
- CTA: "Shop Pet Collection"

#### Apparel Section (id="apparel")
- Heading: "Love at First Wear"
- Subtitle: "Your clothing should reflect your unique style and personality"
- Grid (2x3 or responsive):
  - img-8.jpg — Kids Black History tee
  - img-9.jpg — Men's branded tee
  - img-10.jpg — Women's cruise tank
  - img-11.jpg — Men's branded tank
  - img-12.jpg — Women's DIVAS sweatshirt
  - img-13.jpg — Women's branded long-sleeve
  - img-14.jpg — Branded hoodie

#### Accessories Section
- img-2.jpg — Tote bag (lifestyle)
- img-4.jpg — Drink koozies
- img-16.jpg — Branded tote bag flat-lay

#### Gift Cards Section (id="gift-cards")
- Heading: "Give the Gift of Creation"
- Subtitle: "Not sure what to choose? A gift card lets your loved one pick the perfect present"
- img-15.jpg — Gift card image
- CTA: "Purchase Gift Card"

#### Sweet & Savory Section (id="treats")
- Heading: "Sweet and Savory Treats"
- Subtitle: "Handmade charcuterie boards and chocolate covered strawberries — perfect for any special occasion"
- Note: "Exclusive to Las Vegas area only 📍"
- img-17.jpg — Charcuterie platter

#### Testimonial Section
- Soft pink background
- Quote: "I recently ordered a custom baby onesie and it was beyond my expectations! The quality of the material and the printing were both fantastic."
- — Sarah R., California
- Heart decorative elements

#### About / Brand Story Section (id="about")
- Heading: "Nothing Says Love Quite Like Amore"
- Brief warm brand statement about handcrafted gifts with love
- Values: Made with Love, One-of-a-Kind, Quality Materials

#### Contact / Footer Section (id="contact")
- Heading: "Let's Create Something Special"
- Contact form (simple: name, email, message) or just email link
- Social links (Instagram, etc.)
- "Amore Creations 💗 Henderson, NV"
- "Bringing Love to Your Home and Style"

## Image Map
All images in public/images/:
- img-1.jpg — Dog with bandana (Pet section hero)
- img-2.jpg — Tote bag lifestyle (Accessories)
- img-3.jpg — Thanks card lifestyle (Cards)
- img-4.jpg — Cruise koozies (Accessories)
- img-5.jpg — Pink watercolor splash (Hero background)
- img-6.jpg — Pet sympathy cards (Cards)
- img-7.jpg — Mother's Day card lifestyle (Cards)
- img-8.jpg — Kids Black History tee (Apparel)
- img-9.jpg — Men's branded tee back (Apparel)
- img-10.jpg — Women's cruise tank (Apparel)
- img-11.jpg — Men's branded tank (Apparel)
- img-12.jpg — Women's DIVAS sweatshirt (Apparel)
- img-13.jpg — Women's branded long-sleeve (Apparel)
- img-14.jpg — Branded hoodie (Apparel)
- img-15.jpg — Gift card lifestyle (Gift Cards)
- img-16.jpg — Branded tote flat-lay (Accessories)
- img-17.jpg — Charcuterie platter (Treats)

## Responsive Breakpoints
- Mobile: < 640px (single column, large touch targets)
- Tablet/iPad: 640px - 1024px (2-column grids, this is the PRIORITY viewport)
- Desktop: > 1024px (3-column grids, max-width container)

## Key Design Rules
- Border radius: rounded-2xl minimum on cards, rounded-full on buttons
- Card shadows: subtle warm shadow (shadow-[0_4px_20px_rgba(0,0,0,0.06)])
- Image treatment: rounded-2xl, subtle hover scale (1.02)
- Sections alternate between warm cream (#FFF9F5) and white (#FFFFFF)
- Pink decorative dividers between major sections
- Heart emoji used sparingly as visual accents
- All images use object-cover with aspect ratios maintained
- Lazy loading on all images below the fold

## Netlify
- public/_redirects: /* /index.html 200
- Contact form: Netlify form detection (hidden form in index.html)
