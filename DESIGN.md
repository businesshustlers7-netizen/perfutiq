# Design System Strategy: The Olfactory Gallery

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Curator."** 

In the world of high-end perfumery, the product is invisible; therefore, the interface must act as the "scent’s silhouette." We move away from the "template" look of standard e-commerce by embracing **Atmospheric Immersion**. This system rejects the rigid, boxy constraints of the web in favor of an editorial layout that feels like a high-fashion lookbook. We utilize intentional asymmetry—placing typography off-center and allowing product imagery to bleed across container boundaries—to create a sense of movement and luxury.

## 2. Color & Tonal Depth
This system operates on a "Low-Light" philosophy. By utilizing a deep, monochromatic base punctuated by a metallic warmth, we simulate the environment of a private boutique at dusk.

### The Palette
- **The Void (Background):** `#131313` (Surface). This is our canvas.
- **The Gild (Primary):** `#f2ca50` (Champagne Gold). Reserved for high-intent actions and brand signatures.
- **The Mist (Secondary):** `#c6c6c6` (Silver). Used for supporting elements and secondary interactions.

### The "No-Line" Rule
**Borders are prohibited for sectioning.** To separate the "Hero" from the "Discovery" section, do not draw a line. Instead, shift the background from `surface` to `surface-container-low`. Boundaries must be felt, not seen.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, physical materials.
*   **Base Level:** `surface` (#131313) for the main page body.
*   **Nesting Level 1:** Use `surface-container-low` (#1c1b1b) for large content areas like product grids.
*   **Nesting Level 2:** Use `surface-container-high` (#2a2a2a) for elevated cards or interactive elements.
*   **Highest Level:** Use `surface-container-highest` (#353534) only for active states or "pop-over" elements.

### The "Glass & Gradient" Rule
For elements that "float" above the content (Navigation Bars, Modals, Drawers), use **Glassmorphism**. Apply `surface` at 60% opacity with a `20px` backdrop blur. To add "soul" to CTAs, apply a subtle linear gradient from `primary` (#f2ca50) to `primary_container` (#d4af37) at a 135-degree angle.

## 3. Typography: The Editorial Voice
Our typography pairing is designed to mirror the contrast between tradition (The Scent) and modernity (The Tech).

*   **Display & Headlines (Noto Serif):** This is our "Couture" voice. Use `display-lg` for product names and `headline-md` for storytelling. The serif choice conveys heritage and prestige. 
*   **Titles & Body (Inter):** This is our "Functional" voice. We use `title-md` for navigation and `body-md` for descriptions. The high x-height of Inter ensures legibility against dark backgrounds.
*   **Letter Spacing:** For `label-md` and `title-sm`, increase letter-spacing by `0.05em` to evoke a high-fashion, airy aesthetic.

## 4. Elevation & Depth
We abandon drop shadows in favor of **Tonal Layering** and **Ambient Light**.

*   **The Layering Principle:** Depth is achieved by "stacking." A `surface-container-lowest` card placed on a `surface-container-low` section creates a natural "recessed" look, suggesting quality and weight.
*   **Ambient Shadows:** If an element must float (e.g., a "Cart" drawer), use a shadow with a blur of `40px`, spread of `-10px`, and an opacity of `8%`. The shadow color should be a tinted version of the surface color, never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke (e.g., input fields), use the `outline-variant` token at **15% opacity**. A solid 100% opaque border is considered a design failure in this system.

## 5. Components

### Buttons (The "Touch of Gold")
*   **Primary:** Background: `primary` gradient; Text: `on_primary` (#3c2f00); Radius: `sm` (0.125rem) for a sharp, architectural feel.
*   **Secondary:** Background: Transparent; Border: `Ghost Border` (outline-variant @ 20%); Text: `on_surface`.
*   **States:** On hover, the primary button should "glow" slightly by increasing the opacity of its ambient shadow, rather than changing color.

### Input Fields
*   **Styling:** No background fill. A single bottom border (1px) using `outline-variant` at 30% opacity. 
*   **Interaction:** On focus, the bottom border transitions to `primary` (#f2ca50) and the label (Inter) slides up and shrinks to `label-sm`.

### Cards & Lists
*   **Forbid Dividers:** Do not use lines to separate list items. Use 24px of vertical white space or a slight hover shift to `surface-bright`.
*   **Imagery:** Product images should occupy the full width of the card, using `surface-container-highest` as a placeholder background color to ensure a seamless "dark" transition.

### Signature Component: The "Scent Profile" Chip
*   **Style:** `surface-container-high` background with a `full` (pill) radius. Use `label-md` for the text. If selected, the chip takes a `Ghost Border` of the `primary` color.

## 6. Do’s and Don’ts

### Do:
*   **Use Asymmetry:** Allow text to occupy the left 40% of a hero and the image to occupy the right 60% with a slight overlap.
*   **Embrace Negative Space:** If a section feels "empty," it’s likely working. High-end design requires room to breathe.
*   **Prioritize Legibility:** Ensure that `on_surface_variant` text is only used for non-essential labels. Critical info must use `on_surface`.

### Don’t:
*   **Don't use Rounded Corners > 8px:** We prefer the "Sharp Premium" look. Stick to `sm` (2px) and `md` (6px) for most components.
*   **Don't use Pure White:** Avoid `#FFFFFF`. Use `on_surface` (#e5e2e1) to prevent "retina burn" against the dark background.
*   **Don't Over-Animate:** Interactions should be "viscous"—slow, ease-out transitions (300ms–500ms). Avoid "snappy" or "bouncy" animations.
