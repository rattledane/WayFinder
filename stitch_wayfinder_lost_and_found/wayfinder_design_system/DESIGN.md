---
name: Wayfinder Design System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#43474c'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#74777d'
  outline-variant: '#c4c6cd'
  surface-tint: '#4e6073'
  primary: '#162839'
  on-primary: '#ffffff'
  primary-container: '#2c3e50'
  on-primary-container: '#96a9be'
  inverse-primary: '#b5c8df'
  secondary: '#865300'
  on-secondary: '#ffffff'
  secondary-container: '#fea520'
  on-secondary-container: '#694000'
  tertiary: '#411d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#612f00'
  on-tertiary-container: '#f78b30'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4fb'
  primary-fixed-dim: '#b5c8df'
  on-primary-fixed: '#091d2e'
  on-primary-fixed-variant: '#36485b'
  secondary-fixed: '#ffddb9'
  secondary-fixed-dim: '#ffb961'
  on-secondary-fixed: '#2b1700'
  on-secondary-fixed-variant: '#663e00'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  h1:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is anchored in a **Corporate/Modern Minimalist** aesthetic, specifically tailored for an educational environment. It prioritizes clarity, trust, and ease of use to reduce the stress associated with lost belongings.

The brand personality is "The Helpful Guide"—reliable, calm, and efficient. The UI evokes a sense of order through generous white space and a restricted color palette, ensuring that the content (the items being found or sought) remains the primary focus. High legibility and intuitive navigation are paramount to accommodate a diverse user base of students, faculty, and parents.

## Colors
This design system utilizes a sophisticated and calming palette. The **Soft Navy Blue** serves as the primary anchor, used for headers, primary actions, and branding elements to establish authority and trust. 

The **Subtle Orange** is reserved for high-priority alerts and "Found" item indicators, providing a warm contrast that draws the eye without causing alarm. Backgrounds are strictly white or very light gray to ensure maximum readability and a clean "gallery" feel for item listings. Neutral grays are used for borders and secondary text to maintain a soft, accessible hierarchy.

## Typography
Inter is the exclusive typeface for this design system, chosen for its exceptional legibility on digital screens and its neutral, utilitarian character. 

Hierarchy is established through weight and scale rather than decorative shifts. Headlines use a tighter letter-spacing and heavier weights to feel grounded, while body text utilizes a generous line-height to ensure the platform is accessible for users skimming through lists of items. Labels for status (e.g., "Found," "Claimed") use uppercase styling to differentiate them from descriptive content.

## Layout & Spacing
The design system employs a **Fixed Grid** model for desktop and a **Fluid Grid** for mobile. A 12-column system is used for the main dashboard and search results, allowing for flexible card layouts (2, 3, or 4 items per row).

Spacing follows a strict 8px base unit. Component internal padding should be generous to maintain the minimalist aesthetic. Information density is kept low; "white space" is treated as a functional tool to separate distinct items and prevent the interface from feeling cluttered, which is vital when displaying many user-submitted photos.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and **Ambient Shadows**. The design system avoids heavy shadows in favor of subtle depth that suggests interactability without breaking the minimalist plane.

- **Level 0 (Base):** White background.
- **Level 1 (Cards):** Soft 1px border (#E2E8F0) with no shadow, or a very faint, large-radius shadow (Blur: 20px, Opacity: 4%) to lift items slightly off the background.
- **Level 2 (Modals/Popovers):** Medium diffused shadow to focus attention and indicate a change in the interaction layer.
- **Interactions:** On hover, cards should transition slightly upward (2px) or gain a slightly more defined shadow to provide tactile feedback.

## Shapes
This design system uses a "Rounded" shape language (0.5rem base) to foster a friendly, approachable, and safe atmosphere appropriate for a school environment. 

Buttons, input fields, and cards all share this radius to maintain visual harmony. Large imagery (item photos) should also utilize the `rounded-lg` or `rounded-xl` tokens to soften the visual impact of varied photo qualities submitted by users.

## Components
- **Buttons:** Primary buttons use the Soft Navy Blue background with white text. Secondary buttons use a ghost style (outline only). All buttons have a minimum height of 44px for touch accessibility.
- **Cards:** The central component. Cards feature a top-aligned image, followed by a title, date, and location. A prominent "status chip" is placed in the top-right corner.
- **Chips/Badges:** Small, rounded elements used for categories (e.g., "Electronics," "Apparel") or status. "Found" chips use the Subtle Orange; "Lost" chips use a soft red.
- **Input Fields:** Clean, minimalist borders that turn Soft Navy Blue on focus. Clear placeholder text is required for help with search queries.
- **Lists:** Used for notification centers or history logs. Items are separated by subtle horizontal rules with high padding to prevent mis-taps.
- **Item Grid:** A responsive layout of cards that adapts from 1 column on mobile to 4 on large screens.
- **Empty State Illustrations:** Simple, line-art illustrations to guide users when no items are found, maintaining the "Helpful Guide" personality.