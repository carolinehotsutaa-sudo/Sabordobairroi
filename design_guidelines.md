# Design Guidelines: Sabor do Bairro

## Design Approach
**Reference-Based Approach** drawing inspiration from community marketplaces (Etsy, local marketplace platforms) combined with hospitality warmth (Airbnb's approachable aesthetic). Focus on trust-building, emotional connection, and showcasing local entrepreneurship through authentic imagery and generous whitespace.

## Core Design Principles
1. **Community First**: Design emphasizes human connection over corporate polish
2. **Visual Storytelling**: Every business gets prominent imagery and personality
3. **Warmth & Accessibility**: Rounded corners, friendly typography, approachable layouts
4. **Trust Through Transparency**: Clear contact info, operating hours, and authentic photos

## Typography System
- **Primary Font**: Nunito or similar rounded sans-serif (Google Fonts) - conveys warmth and approachability
- **Headings**: Font weight 700-800, sizes from text-2xl to text-5xl
- **Body Text**: Font weight 400-600, text-base to text-lg for readability
- **Business Info**: Font weight 500, slightly smaller for contact details

## Layout & Spacing
**Spacing Scale**: Use Tailwind units of 4, 6, 8, 12, 16, 20, and 24 consistently
- Section padding: py-16 to py-24 on desktop, py-12 on mobile
- Card spacing: p-6 to p-8
- Grid gaps: gap-6 to gap-8
- Container: max-w-7xl with px-4 to px-6

**Grid System**:
- Desktop: 2-3 column grids for business cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Mobile: Single column stacking
- Business detail cards: Full-width with image-text split on desktop

## Page-Specific Layouts

### Home Page
- **Hero Section** (80vh): Full-width hero image showing community gathering or local market scene with centered overlay text and primary CTA
- **Mission Statement**: Single column, centered, max-w-3xl
- **Featured Businesses**: 2-column grid showcasing Moramey and Toque Doce with images, brief description, and "Ver Detalhes" CTA
- **How It Works**: 3-column grid explaining the platform's community benefits
- **CTA Section**: Centered call-to-action encouraging local support

### Quem Somos (About)
- **Story Section**: Single column narrative with max-w-4xl, including community photos
- **Values**: 3-column grid with icons representing community values (apoio local, qualidade, vizinhança)
- **Impact Metrics**: 4-column stats display (empreendedores cadastrados, produtos disponíveis, etc.)

### Produtos (Products)
- **Business Cards Grid**: 2-3 column layout featuring:
  - Large business/product image (aspect-ratio-4/3)
  - Business name and category badge
  - Full address with map icon
  - Clickable phone number with phone icon
  - Operating hours in organized list format
  - "Saber Mais" button
- **Filter/Category Tabs**: Horizontal pills for categorizing (Restaurantes, Confeitarias, Artesanato)

### Contato (Contact)
- **2-Column Layout**:
  - Left: Contact form (Nome, Email, Mensagem, checkbox "Sou empreendedor")
  - Right: Information block (address if applicable, email, social media links)
- **FAQ Accordion**: Common questions about joining the platform

## Component Library

### Business Card Component
- Rounded corners (rounded-xl)
- Soft shadow (shadow-lg)
- Image at top with gradient overlay on hover
- Padding: p-6
- Info sections with icon prefixes (location, phone, clock)
- Operating hours displayed as structured list with day-time pairs

### Navigation
- Sticky header with logo left, nav items right
- Mobile: Hamburger menu with slide-in drawer
- Active page indicator with underline or background highlight

### Buttons
- **Primary**: Rounded-full, px-8 py-3, font-semibold
- **Secondary**: Outlined version with transparent background
- **Blur effect** when placed over images (backdrop-blur-sm bg-white/90)

### Forms
- Rounded inputs (rounded-lg)
- Clear labels above fields
- Generous padding (p-3 to p-4)
- Focus states with ring

### Icons
Use **Heroicons** (outline and solid variants) via CDN for consistency:
- MapPin for addresses
- Phone for contact
- Clock for operating hours
- User for testimonials
- Sparkles for featured items

## Images

### Hero Image
Large, full-width hero on Home page depicting warm community scene - local market, neighbors shopping, or artisan products display

### Business Images
- Moramey: Provided restaurant exterior/interior photo
- Toque Doce: Provided cake/confectionery product photo
- Each business gets prominent featured image in card and detail views

### Supporting Imagery
- About page: Community gathering photos, local neighborhood scenes
- Subtle background textures or patterns suggesting warmth and hominess

## Responsive Behavior
- **Desktop (lg:)**: Multi-column grids, horizontal navigation, spacious layouts
- **Tablet (md:)**: 2-column grids, maintained spacing
- **Mobile**: Single column, stacked layouts, hamburger menu, touch-friendly buttons (min-height: 44px)

## Accessibility & Polish
- All interactive elements meet 44x44px minimum touch target
- Phone numbers and addresses are clickable links
- Operating hours clearly formatted and easy to scan
- High contrast text on backgrounds
- Semantic HTML structure for screen readers
- Alt text for all business and product images describing the content