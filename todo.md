# Ashan Motors - Development Plan

## Design Guidelines

### Design References
- **Primary**: https://ashanmotors.com/ - Car dealership in Mombasa
- **Style**: Dark luxury automotive theme with bold imagery

### Color Palette
- Primary Dark: #1a1a2e (Deep navy/black - header/footer)
- Secondary Dark: #16213e (Dark blue - sections)
- Accent Red: #e63946 (CTA buttons, highlights)
- Accent Gold: #d4a843 (Premium accents)
- White: #ffffff (Text on dark backgrounds)
- Light Gray: #f8f9fa (Light section backgrounds)
- Card BG: #0f0f23 (Dark card backgrounds)
- Text Muted: #a0a0b0 (Secondary text)

### Typography
- Headings: Inter, font-weight 700-800
- Body: Inter, font-weight 400
- Navigation: Inter, font-weight 600

### Key Component Styles
- **Cards**: Dark background with subtle border, rounded-xl, hover lift effect
- **Buttons**: Red accent (#e63946), white text, rounded-lg
- **Navigation**: Fixed top, dark background with logo
- **Floating buttons**: WhatsApp green (#25D366), Phone blue (#0077B6)

### Layout
- Hero: Full viewport with overlay gradient
- Sections: 80px vertical padding
- Grid: 4 cols desktop, 2 tablet, 1 mobile
- Cards: 16px gap

### Images to Generate
1. **hero-showroom-luxury-cars.jpg** - Luxury car showroom with dramatic lighting, multiple premium vehicles on display (Style: photorealistic, dark mood, 1024x576)
2. **hero-mercedes-night.jpg** - Black Mercedes-Benz on a dark road at night with city lights reflection (Style: photorealistic, cinematic, 1024x576)
3. **suv-category.jpg** - Premium SUV in dramatic outdoor setting (Style: photorealistic, 1024x768)
4. **sedan-category.jpg** - Elegant sedan on a clean background (Style: photorealistic, 1024x768)

---

## Development Tasks

### Files to Create (8 files max):
1. **src/pages/Index.tsx** - Main homepage with all sections
2. **src/components/Navbar.tsx** - Sticky navigation with logo and mobile menu
3. **src/components/HeroSection.tsx** - Hero slider with search filter
4. **src/components/BrandSection.tsx** - Browse by brand + body type + price range
5. **src/components/FeaturedListings.tsx** - Tabbed car listings with cards
6. **src/components/WhyChooseUs.tsx** - Features + Payment info banner
7. **src/components/Footer.tsx** - Complete footer with all info
8. **src/components/FloatingButtons.tsx** - WhatsApp + Call floating buttons