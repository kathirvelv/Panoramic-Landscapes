# Durham Custom Hardscaping (Panoramic Landscapes)
### 4-Page Luxury Portfolio Hub for Durham's Finest Estates

An architectural, mobile-responsive luxury portfolio website engineered with **React JS**, **Vite**, **Tailwind CSS**, and **React Router**. Designed specifically for high-end residential commissions across Duke Forest, Hope Valley, Trinity Park, and the Greater Triangle Area.

---

## 🏛️ Brand & Architectural Overview

- **Brand Name**: Durham Custom Hardscaping (Panoramic Landscapes LLC)
- **Design Aesthetic**: Architectural Digest / Ultra-Luxury Estate Masonry (Dark slate charcoal `#090B0E`, Appalachian bluestone tones, and brushed champagne gold `#D4AF37`)
- **Typography**: Editorial classical serif (`Cinzel`) paired with geometric structural sans (`Plus Jakarta Sans`)
- **Key Positioning**: Master-planned natural stone patios, structural boulder walls, and outdoor living environments built for generations with zero-shifting engineering.

---

## 📄 Multi-Page Blueprint Architecture

### 1. Home Page (`/`)
- **Hero Section (Above the Fold)**:
  - Headline: *"Architectural Hardscaping Built for Durham's Finest Estates."*
  - Sub-headline: *"We design and construct master-planned natural stone patios, structural boulder walls, and breathtaking outdoor living environments that permanently elevate your property value."*
  - Primary CTAs: `[Book an Elite Design Consultation]` (links to `/consultation`) | `[Explore the Portfolio]` (links to `/patios-hardscapes`)
  - Live metric anchors: `$45M+ Estate Value Created`, `100% Quarried Natural Stone`, `25-Year Structural Warranty`.
- **Core Value Proposition**:
  - *"True luxury isn’t manufactured—it is meticulously carved."*
  - Deep-dive into thermal bluestone, native boulders (40+ tons capacity), and master-crafted timber.
- **Client Video Testimonials**:
  - Section: *"Hear from Our Clients in Hope Valley & Trinity Park"*
  - 3 high-production 4K video case studies with verified equity additions (+$380k, +$420k, +$290k) and interactive video player modal preview.
- **Global Trust Features & Footer**:
  - Serving: Durham, Chapel Hill, and the Greater Triangle Area.
  - Credentials: Fully Licensed, Insured, and Bonded Master Craftsmanship.
  - Hours: Mon–Fri: 8:00 AM – 6:00 PM | Saturday by Appointment Only.

### 2. Stone Patios & Hardscapes (`/patios-hardscapes`)
- **Section Intro**:
  - Headline: *"Master-Class Stonework. Structural Integrity."*
  - Hand-laid masonry techniques paired with modern civil engineering.
- **Core Service Offerings**:
  1. *Natural Stone Patios*: Custom-cut flagstone, thermal bluestone, irregular geometric layouts structurally engineered for zero-shifting.
  2. *Structural Boulder Walls*: Massive raw boulder retention systems and terraced steps designed to stabilize Durham's heavy red clay slopes.
  3. *Custom Pathways & Steps*: Hand-selected stone steps, winding estate pathways, and custom structural entryways.
- **Deep-Dive Case Studies**:
  - *Case Study 1: The Duke Forest Terraced Estate*: 120-linear-foot boulder retention system handling an 18-ft grade drop and torrential runoff.
  - *Case Study 2: Classic Elegance in Trinity Park*: Irregular flagstone patio tailored to match the historic architectural preservation code of a multi-million dollar century manor.

### 3. Outdoor Living & Showcase (`/outdoor-living`)
- **Section Intro**:
  - Headline: *"Your Estate, Extended. Masterful Entertainment Spaces."*
  - Multi-sensory fire, water, and structural lighting integrations.
- **Core Features**:
  - *Custom Fire Pits & Rumford Fireplaces*: Custom-poured, natural stone-faced propane or wood-burning focal points generating 65,000–120,000 BTUs for deep-winter hosting.
  - *Architectural Outdoor Kitchens*: Fully integrated culinary suites with marine-grade stainless appliances, cast-in-place concrete/flamed granite countertops, and wood-fired pizza ovens.
- **Night & Water Feature Showcase**:
  - **Interactive Day-to-Night Slider**: Touch and drag comparison slider letting prospective estate owners watch a daytime stone patio transform into an illuminated evening oasis.
  - *The Lighting Element*: Low-voltage LED wash lighting on boulders, step under-lights, and silhouette tree up-lighting.
  - *The Water Element*: Natural stone waterfalls, bubbling basalt columns, and hidden pondless recirculating streams for acoustic privacy.

### 4. Design Consultation (`/consultation`)
- **Section Intro**:
  - Headline: *"Initiate Your Architectural Transformation"*
  - Annual limited commissions calendar note.
- **Multi-Step Qualifying Consultation Wizard**:
  - **Step 1: Contact & Location Info** (Full Name, Phone, Email, Property Street Address validating Triangle locations).
  - **Step 2: Project Scope Selection** (Natural Stone Patio, Boulder Retaining Wall, Outdoor Kitchen, Fire Feature, Lighting & Water Showcase).
  - **Step 3: Realistic Investment Budget** (`$20,000–$35,000`, `$35,000–$50,000`, `$50,000–$75,000`, `$75,000+`). *Psychological anchor note: filters out low-budget tire-kickers and establishes luxury pricing expectations.*
  - **Step 4: Project Timeline & Uploads** (Timeline selection + Drag-and-drop property photos/lot surveys upload zone + celebratory gold confetti submission confirmation).
- Direct VIP Master Mason concierge line: `(919) 555-0192`.

---

## 🎨 Custom Logo & Branding Assets

- Vector SVG logo emblem (`/public/logo.svg` & `src/components/BrandLogo.jsx`):
  - Handcrafted architectural keystone hexagon frame
  - Masonry-chiseled "D" monogram with champagne gold gradient
  - Architectural facets and gold keystone crown
  - Clean typographic hierarchy with sub-tagline for Duke Forest & Hope Valley.
- Vector Favicon (`/public/favicon.svg`).

---

## 🛠️ Local Development & Build

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 🚀 GitHub Push & Vercel Deployment

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "feat: complete luxury 4-page architectural portfolio for Durham Custom Hardscaping"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### 2. Deploy to Vercel
This repository is pre-configured with `vercel.json` for SPA routing:
```json
{
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

To deploy via Vercel:
1. Import this repository in your [Vercel Dashboard](https://vercel.com/new).
2. Framework Preset will automatically detect **Vite**.
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Click **Deploy**!
