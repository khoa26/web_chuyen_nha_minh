---
name: Chuyện Nhà Mình
description: A warm, friendly family conversation experience grounded in Vietnamese cultural memory.
colors:
  saffron: "#d35400"
  saffron-light: "#e67e22"
  family-cream: "#fff3e0"
  warm-paper: "#faf9f5"
  sage-surface: "#edf3e8"
  sage-ink: "#486044"
  memory-blue: "#58728a"
  earth-rose: "#a24b38"
  landscape-olive: "#637246"
  white: "#ffffff"
  soft-gray: "#f9f9f9"
  border-gray: "#eeeeee"
  body-gray: "#555555"
  text-gray: "#444444"
  text-dark: "#333333"
  footer-slate: "#2c3e50"
typography:
  display:
    fontFamily: "serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
  headline:
    fontFamily: "serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
  title:
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  brand:
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  body-large:
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "normal"
  section-subheading:
    fontFamily: "serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
  card-label:
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "normal"
  card-title:
    fontFamily: "serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "normal"
  caption:
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  sm: "10px"
  md: "15px"
  lg: "20px"
  pill: "30px"
  capsule: "50px"
spacing:
  xs: "10px"
  sm: "15px"
  md: "20px"
  lg: "30px"
  xl: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.saffron-light}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  navigation-link:
    backgroundColor: "{colors.soft-gray}"
    textColor: "{colors.body-gray}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  feature-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text-gray}"
    rounded: "{rounded.md}"
    padding: "30px"
  family-surface:
    backgroundColor: "{colors.family-cream}"
    textColor: "{colors.text-gray}"
    rounded: "{rounded.lg}"
    padding: "40px 30px"
---

# Design System: Chuyện Nhà Mình

## Overview

**Creative North Star: "The Warm Family"**

The incumbent visual system creates a cozy, natural family atmosphere where conversations can begin spontaneously and close the distance between members. Warm Vietnamese Saffron accents sit against white and Family Cream surfaces, while softly rounded containers and familiar typography keep the experience welcoming rather than formal.

The system is friendly and attractive with a clearly layered, gently tactile surface language. Serif headings add a small nostalgic note; Segoe UI body copy keeps long Vietnamese product descriptions practical and readable. Cultural imagery carries much of the emotional character, while the interface remains simple enough for multi-generational use.

**Key Characteristics:**
- Warm orange emphasis on light, readable surfaces.
- Familiar sans-serif reading text paired with serif section headings.
- Softly rounded cards with ambient elevation and responsive stacking.
- Cultural photography and illustration are treated as important emotional anchors.

## Colors

The palette is a warm saffron accent system supported by paper-like neutrals, charcoal text, and a slate footer.

### Primary
- **Vietnamese Saffron** (`{colors.saffron}`): The main brand accent for the logo, section headings, borders, table headers, links, and primary purchase action.
- **Sunlit Saffron** (`{colors.saffron-light}`): A brighter interaction state used on hovered purchase actions and contact links.

### Neutral
- **Family Cream** (`{colors.family-cream}`): A warm supportive surface for vision, mission, audience, and highlighted explanatory content.
- **Warm Paper** (`{colors.warm-paper}`): A quiet alternate section surface that separates product information from white sections.
- **Sage Surface** (`{colors.sage-surface}`) and **Sage Ink** (`{colors.sage-ink}`): A calm secondary pairing reserved for the mission panel, signaling reflection and continuity.
- **Memory Blue** (`{colors.memory-blue}`): A muted blue for the Truyện cổ tích Việt Nam campaign theme, giving memory and storytelling a distinct voice.
- **Earth Rose** (`{colors.earth-rose}`): A grounded rose-earth accent for the Tranh Đông Hồ campaign theme.
- **Landscape Olive** (`{colors.landscape-olive}`): A natural olive accent for the Danh lam thắng cảnh Việt Nam campaign theme.
- **White** (`{colors.white}`): The primary card, table, modal, and content surface.
- **Soft Gray** (`{colors.soft-gray}`): The navigation rail surface.
- **Border Gray** (`{colors.border-gray}`): Quiet table rules and fine navigation borders.
- **Body Gray** (`{colors.body-gray}`): Default paragraph and supporting copy.
- **Text Gray** (`{colors.text-gray}`): Stronger readable copy for main descriptions.
- **Text Dark** (`{colors.text-dark}`): Labels and high-emphasis table content.
- **Footer Slate** (`{colors.footer-slate}`): The grounding footer surface with white text.

### Named Rules
**The Saffron Welcome Rule.** Use the warm orange accent to invite attention and action, while keeping most reading surfaces light and calm.

**The Supporting Palette Rule.** Secondary colors identify meaningful content groups; they never compete with the primary purchase action.

## Typography

**Display Font:** Generic serif (browser serif fallback)
**Body Font:** Segoe UI (with Tahoma, Geneva, Verdana, sans-serif fallbacks)

**Character:** Headings carry a lightly nostalgic, editorial warmth; body copy is straightforward, spacious, and familiar for comfortable reading across generations.

### Hierarchy
- **Display** (400, 36px, 1.15): Centered section titles and major content landmarks; reduces to 28px on small screens.
- **Headline** (400, 28px, 1.2): Vision, mission, audience, and product sub-section headings.
- **Section subheading** (400, 26px, 1.2): Vision/mission headings and modal identity.
- **Title** (400, 20px, 1.25): Crowdfunding card titles and named content.
- **Card label** (600, 18px, 1.35): Feature card titles and compact content headings.
- **Brand** (700, 24px, 1.2): Navigation identity.
- **Body** (400, 16px, 1.7): Product descriptions, supporting content, and contact details.
- **Body large** (400, 17px, 1.75): Introductory paragraphs and audience copy.
- **Label / caption** (600/400, 14–15px, 1.4): Navigation links, table headings, footer, and compact actions.

### Named Rules
**The Familiar Reading Rule.** Keep long-form Vietnamese copy in Segoe UI with generous line height; reserve serif for headings and meaningful names.

## Layout

The page uses a single centered content column with a maximum width of 1100px and full-width section bands. Sections breathe with 80px vertical padding on larger screens and 40px on screens below 768px. The navigation is fixed, initially spacious, and compresses after scrolling; the hero fills the available viewport below the navigation and uses a photographic background.

Content is organized through two-column vision/mission blocks, flexible feature cards, a centered audience panel, a constrained product table, and a three-card crowdfunding grid. Cards wrap naturally with minimum widths around 280–300px. Below 768px, the navigation stacks, its links become horizontally scrollable touch targets, and the header receives explicit clearance; below 576px, contact rows stack and table padding/type reduce for narrow screens. Safe-area insets are honored on mobile web.

## Elevation & Depth

This system is clearly layered. White cards and panels rise above warm section surfaces through soft neutral shadows, while interactive states deepen the lift with saffron-tinted shadows and small upward movement. The contact modal uses the strongest elevation, a dark translucent backdrop, and blur to separate the conversation from the page behind it.

Motion is restrained and purposeful: the family scene settles into view once on entry, while hover and modal transitions provide quick feedback without delaying reading. The system respects `prefers-reduced-motion` by collapsing nonessential animation and transition durations.

The hero uses a deliberate memory-window treatment: the family artwork sits inside a rounded Family Cream frame, then progressively opens toward the viewport as it enters view when scroll-driven animation is supported. The static framed image remains the fallback.

The brand mark is also a home action: returning to the top briefly pulses the memory window, acknowledging the user's return without blocking navigation. It is available by pointer and keyboard and is silent under reduced-motion preferences.

### Shadow Vocabulary
- **Quiet card lift** (`0 4px 15px rgba(0, 0, 0, 0.04–0.08)`): Default elevation for feature cards, tables, and content panels.
- **Interactive lift** (`0 8px 25px rgba(211, 84, 0, 0.1)` to `0 12px 30px rgba(211, 84, 0, 0.15)`): Hover response for feature and crowdfunding cards.
- **Modal depth** (`0 20px 60px rgba(0, 0, 0, 0.3)`): Strong separation for the contact dialog.

### Named Rules
**The Gentle Lift Rule.** Elevation should feel tactile and welcoming, never glossy or heavy; reserve the deepest shadow for the modal.

## Shapes

The form language is soft and approachable. Navigation and purchase actions use pill silhouettes, while cards and panels use 10–20px rounded corners. Images are clipped to their card corners, table corners are clipped by overflow, and the contact card uses a distinctive 6px saffron left edge rather than a full border.

## Components

### Buttons
- **Shape:** Friendly pill silhouette (30px radius).
- **Primary:** Vietnamese Saffron background, white text, bold 15px label, and `10px 24px` internal padding.
- **Hover / Focus:** Brightens to Sunlit Saffron, rises 2px, and gains a stronger saffron shadow over a 0.2–0.3s transition.

### Cards / Containers
- **Corner Style:** 10px for tables, 15px for feature and image cards, 20px for family surfaces and the contact card.
- **Background:** White cards over white, Warm Paper, or Family Cream section bands.
- **Shadow Strategy:** Quiet card lift at rest; saffron-tinted interactive lift on hover.
- **Border:** Feature cards use a 4px saffron top edge; the contact card uses a 6px saffron left edge.
- **Internal Padding:** Commonly 30px for cards and 40px for highlighted family surfaces.

### Navigation
- **Style:** Fixed full-width bar with brand identity, pill-like link rail, and a prominent purchase action.
- **Default / Hover:** Gray navigation links sit on Soft Gray; hover adds Family Cream, Saffron text, a small lift, and a quiet accent shadow.
- **Scrolled:** The bar compresses, removes its image background, and becomes an almost-opaque white surface.
- **Mobile:** Logo, links, and purchase action stack; links remain usable through horizontal scrolling.

### Contact Modal
- **Style:** Centered white contact card with a saffron left rail, rounded 20px corners, and structured label/value rows.
- **Behavior:** Hidden with opacity and visibility until activated; the card enters with a short upward slide and scale transition over a blurred dark overlay using a confident ease-out curve.

### Product Table
- **Style:** White, centered, max-width 800px table with clipped 10px corners, saffron header row, fine gray rules, and alternating Warm Paper rows.
- **Behavior:** Even rows and hovered rows receive a quiet tonal shift to preserve scanability.

## Do's and Don'ts

### Do:
- **Do** use Vietnamese Saffron for meaningful actions, headings, and small structural accents.
- **Do** keep reading areas light, spacious, and easy to scan.
- **Do** pair familiar sans-serif body copy with restrained serif headings.
- **Do** use rounded, softly elevated containers for tactile warmth.
- **Do** preserve Vietnamese cultural imagery as part of the emotional identity.

### Don't:
- **Don't** turn the warm accent into a full-page saturated background.
- **Don't** replace the approachable card language with sharp, severe geometry.
- **Don't** use dense text blocks without the existing generous line height and section rhythm.
- **Don't** make shadows darker or more dramatic than the modal treatment.
- **Don't** introduce visual language that makes the family product feel competitive, corporate, or cold.