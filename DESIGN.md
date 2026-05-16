---
name: High-Velocity Trading
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#4d4732'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#7e775f'
  outline-variant: '#d0c6ab'
  surface-tint: '#705d00'
  primary: '#705d00'
  on-primary: '#ffffff'
  primary-container: '#ffd700'
  on-primary-container: '#705e00'
  inverse-primary: '#e9c400'
  secondary: '#b51c00'
  on-secondary: '#ffffff'
  secondary-container: '#dc3214'
  on-secondary-container: '#fffbff'
  tertiary: '#5f5e5e'
  on-tertiary: '#ffffff'
  tertiary-container: '#dcd9d9'
  on-tertiary-container: '#605f5e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe16d'
  primary-fixed-dim: '#e9c400'
  on-primary-fixed: '#221b00'
  on-primary-fixed-variant: '#544600'
  secondary-fixed: '#ffdad3'
  secondary-fixed-dim: '#ffb4a5'
  on-secondary-fixed: '#3e0400'
  on-secondary-fixed-variant: '#8e1300'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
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
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
spacing:
  base: 4px
  container-max: 1440px
  gutter: 24px
  margin-page: 48px
  stack-xs: 8px
  stack-md: 24px
  stack-xl: 64px
---

## Brand & Style
This design system establishes an environment of high-stakes precision and rapid execution. The aesthetic is a hybrid of **Minimalism** and **Glassmorphism**, emphasizing high-density data without visual clutter. The "aggressive" professional tone is achieved through stark color contrasts and uncompromising geometric forms. 

The user experience focuses on "The Flow"—a state where traders can process complex market signals instantly. The design avoids soft edges or decorative flourishes, favoring a technical, engine-like interface that prioritizes speed and structural integrity.

## Colors
The palette is built on extreme functional contrast. **Vibrant Yellow** serves as the primary action color, used for "Buy" signals, primary CTAs, and critical progress indicators. **Deep Charcoal** provides the structural weight, used for navigation sidebars, headers, and heavy typography to ground the interface.

**Crisp White** is the primary canvas, ensuring maximum legibility for complex charts. **Secondary Red** is reserved strictly for "Sell" actions, negative market movement, and high-priority alerts. This binary color logic ensures that users can interpret market shifts through peripheral vision alone.

## Typography
Typography is treated as a data visualization tool. **Space Grotesk** is used for headlines to provide a technical, futuristic edge that feels both authoritative and fast. Its geometric construction mirrors the "sharp" design philosophy.

**Inter** handles all functional and tabular data. It is chosen for its exceptional readability at small sizes, which is vital for ticker tapes, order books, and trade histories. Numerical data should always use tabular lining figures to ensure vertical alignment in columns.

## Layout & Spacing
The design system utilizes a **12-column fixed grid** for top-level page architecture, ensuring a consistent dashboard feel across different modules. A 4px base unit drives all spacing decisions, creating a tight, rigorous rhythm.

Data density is a priority. Margins are generous on editorial pages to maintain "trust and clarity," but contract significantly within trading terminals to maximize the information displayed above the fold. Gutters are kept wide enough to clearly separate distinct data streams.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Tonal Layering** rather than traditional shadows. 
- **The Base:** Solid white or light grey (#F5F5F5).
- **The Glass Layer:** Semi-transparent white (80% opacity) with a 20px backdrop blur, used for floating panels or modal overlays.
- **The Accent Layer:** Deep Charcoal (#1A1A1A) used for high-contrast sidebars to create a sense of "command and control."
- **Borders:** Instead of shadows, use 1px solid borders in a light grey (#E0E0E0) to define sections. This maintains the "sharp, geometric" requirement and prevents the UI from feeling "muddy."

## Shapes
This design system uses a **0px (Sharp)** corner radius for all core components. Every button, input field, and card container must have 90-degree angles. This geometric rigidity communicates precision, institutional stability, and technical sophistication.

Graphic elements should utilize diagonal lines and "clipped" corners (45-degree angles) for decorative accents to reinforce the high-energy, aggressive aesthetic.

## Components
- **Buttons:** Primary buttons are Solid Yellow (#FFD700) with Black text. Secondary buttons use a heavy 2px Black border with no fill. All buttons are rectangular with zero corner radius.
- **Inputs:** Clean, white backgrounds with 1px black bottom-borders only. Focus states trigger a full 2px Yellow border.
- **Chips/Signals:** Small, rectangular labels. Positive signals use Black text on Yellow; Urgent/Negative signals use White text on Red.
- **Glass Cards:** Used for dashboard widgets. They feature a 1px white border, semi-transparent background, and a subtle backdrop blur to separate data layers.
- **Data Tables:** Highly condensed. Row hover states use a subtle Yellow tint (5% opacity). Header cells use the `label-bold` typographic style for maximum clarity.
- **Ticker Tape:** A continuous horizontal scroll at the top or bottom of the viewport using the Deep Charcoal background and White/Yellow text to show real-time market movement.