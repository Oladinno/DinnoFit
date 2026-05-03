---
name: Kinetic Performance
colors:
  surface: '#121317'
  surface-dim: '#121317'
  surface-bright: '#38393d'
  surface-container-lowest: '#0d0e12'
  surface-container-low: '#1a1b1f'
  surface-container: '#1e1f23'
  surface-container-high: '#292a2e'
  surface-container-highest: '#343539'
  on-surface: '#e3e2e7'
  on-surface-variant: '#c4c9ac'
  inverse-surface: '#e3e2e7'
  inverse-on-surface: '#2f3034'
  outline: '#8e9379'
  outline-variant: '#444933'
  surface-tint: '#abd600'
  primary: '#ffffff'
  on-primary: '#283500'
  primary-container: '#c3f400'
  on-primary-container: '#556d00'
  inverse-primary: '#506600'
  secondary: '#d3fbff'
  on-secondary: '#00363a'
  secondary-container: '#00eefc'
  on-secondary-container: '#00686f'
  tertiary: '#ffffff'
  on-tertiary: '#21323e'
  tertiary-container: '#d2e5f5'
  on-tertiary-container: '#556774'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#7df4ff'
  secondary-fixed-dim: '#00dbe9'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#d2e5f5'
  tertiary-fixed-dim: '#b6c9d8'
  on-tertiary-fixed: '#0b1d29'
  on-tertiary-fixed-variant: '#374956'
  background: '#121317'
  on-background: '#e3e2e7'
  surface-variant: '#343539'
typography:
  display-xl:
    fontFamily: Lexend
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.5'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  data-metric:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: -0.01em
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 16px
  margin-mobile: 20px
  container-max: 1200px
---

## Brand & Style
The brand personality is rooted in high-performance athletics and precision data. This design system targets serious athletes and fitness enthusiasts who require clarity and speed in their digital tools. The UI evokes a sense of momentum and authority, functioning as a digital "coach" that empowers users through actionable insights.

The design style is **High-Contrast / Bold** with elements of **Minimalism**. By stripping away unnecessary ornamentation and utilizing a "Dark Mode First" approach, the system focuses the user's attention entirely on performance metrics and progress. Visual interest is generated through aggressive typography, vibrant accent colors against deep backgrounds, and a rigorous adherence to a structural grid.

## Colors
This design system utilizes a high-octane palette designed for visibility in high-movement environments (e.g., gym floors or outdoor runs). 

- **Primary (Electric Lime):** Used for primary actions, progress indicators, and "success" states. It represents energy and growth.
- **Secondary (Cyan):** Used for secondary metrics, data visualizations, and interactive elements that require distinction from the primary path.
- **Backgrounds:** A deep, near-black charcoal (`#0A0A0A`) provides the foundation, reducing eye strain and maximizing the vibrance of the accent colors.
- **Surfaces/Grays:** Secondary grays are used to create hierarchy for data cards and subtle borders, ensuring the interface feels layered rather than flat.

## Typography
Typography is treated as a critical data-delivery mechanism. 

- **Lexend** is used for headings to provide an athletic, readable, and motivating feel.
- **Inter** handles all body copy and long-form data logs, ensuring maximum legibility across all device types.
- **Space Grotesk** is reserved for labels and specific data metrics, offering a technical, "instrument-panel" aesthetic that reinforces the data-driven nature of the app.

Heavy weights are prioritized for key performance indicators (KPIs) to ensure they are readable at a glance during intense physical activity.

## Layout & Spacing
The layout philosophy follows a **Fluid Grid** model based on a 4px baseline rhythm. For mobile interfaces, a 4-column grid is used with 16px gutters and 20px side margins.

Information density is high but organized. We use generous vertical spacing (XL) between major content sections to prevent visual "noise," while internal card elements use tighter (SM/MD) spacing to group related data points. All components should align strictly to the 4px grid to maintain a disciplined, professional appearance.

## Elevation & Depth
In this design system, depth is achieved through **Tonal Layers** rather than traditional shadows. This maintains the high-contrast, performance-oriented aesthetic.

- **Level 0 (Base):** Deep charcoal (`#0A0A0A`).
- **Level 1 (Cards/Containers):** Dark gray (`#1A1A1A`) with a subtle 1px border (`#2C2C2E`) to define edges.
- **Level 2 (Modals/Popovers):** Mid-gray (`#2C2C2E`) with a vibrant accent-colored glow (low-opacity Primary color) used sparingly to indicate active focus.

Avoid blurred shadows. Depth should feel structural and architectural, using solid color fills and crisp lines to separate the interface's functional planes.

## Shapes
The shape language is **Soft (1)**. This offers a balance between the aggressive, technical nature of the brand and the ergonomic, human-centric focus of fitness. 

Buttons and data cards use a 0.25rem corner radius. Larger containers or feature sections may use `rounded-lg` (0.5rem). The use of perfectly sharp corners is avoided to prevent the UI from feeling too "hostile" or "engineered," maintaining an approachable, empowering feel.

## Components
- **Buttons:** High-contrast, full-width blocks. Primary buttons use the Electric Lime background with black text for maximum punch. Secondary buttons use a transparent background with a 2px Cyan border.
- **Data Cards:** Content is housed in Level 1 surface cards. Metrics should be prominent, using the `data-metric` type style. Progress bars within cards use the Primary accent against a dark track.
- **Input Fields:** Minimalist with high-visibility focus states. When active, the border shifts to the Primary color and the label (Space Grotesk) persists above the field.
- **Chips/Status Tags:** Small, pill-shaped elements used for workout categories or difficulty levels. Use low-opacity fills of the accent colors with high-saturation text.
- **Performance Charts:** Line and bar charts should use the Primary and Secondary colors exclusively. Use thin, 1px grid lines in the neutral gray to keep the focus on the data trend.
- **Logging Triggers:** Floating action buttons or persistent bottom sheets for quick data entry (e.g., "Add Set" or "Log Weight"). These should always use the Primary accent color to denote their importance.