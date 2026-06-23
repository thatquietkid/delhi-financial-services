# Delhi Financial Services - Refined Institutional Design System

This document outlines the visual theme, typography, color palette, components, layout principles, and code assets required to recreate the **Delhi Financial Services** web page.

---

## 1. Visual Theme & Concept

*   **Aesthetic**: Modern Institutionalism combined with Minimalist Luxury.
*   **Brand Values**: Generational stability, intellectual authority, transparency, and premium service.
*   **Design Cues**: Generous whitespace, thin hairline borders, high-contrast serif headlines for editorial weight, and clean geometric sans-serif body copy for legibility.
*   **Dynamic Features**: Fluid, interactive WebGL background shader representing dynamic market/wealth flows; micro-interactions (shimmering buttons, subtle card lift, and hover-triggered gold highlights).

---

## 2. Color Palette & Roles

The system uses a tailored color scale based on the Material Design 3 palette, curated to project safety and prestige:

### Brand Colors
*   **Primary (Deep Navy)**: `#00081e`
    *   *Usage*: Page headings, main brand identifiers, and dominant background weights.
*   **Primary Container (Classic Navy)**: `#0a1f44`
    *   *Usage*: Buttons, input focus borders, and dark section containers.
*   **Secondary (Prestige Gold)**: `#775a19` (Gold tint: `#C5A059` used in WebGL shader / `#ffdea5` for secondary fixed elements)
    *   *Usage*: Primary call-to-actions, iconography, active indicators, and highlight accents.

### Neutral Scale
*   **Canvas Background (Surface Bright)**: `#f7f9fb`
    *   *Usage*: Default page background.
*   **Elevated Surface (Lowest Container)**: `#ffffff`
    *   *Usage*: Active cards, navigation bars, dropdowns, and form containers.
*   **Surface Dim**: `#d8dadc`
    *   *Usage*: Inactive status background.
*   **Surface Container (Low/High)**: `#f2f4f6` / `#e6e8ea`
    *   *Usage*: Alternating sections, card grids, and table row stripes.
*   **On-Surface / Text**: `#191c1e`
    *   *Usage*: Primary body copy.
*   **On-Surface Variant / Secondary Text**: `#44464e`
    *   *Usage*: Secondary labels, descriptions, and metadata.

### Borders & Outlines
*   **Outline / Dividers**: `#75777f`
*   **Outline Variant (Hairline Borders)**: `#c5c6cf`
    *   *Usage*: 1px container borders and section separators.

---

## 3. Typography & Hierarchy

The typography pairs a **Heritage Serif** for headers and a **Clear Sans-Serif** for administrative and body text.

*   **Headline Font Family**: `Lora`, `Playfair Display`, `serif`
*   **Body Font Family**: `Inter`, `Public Sans`, `sans-serif`

| Scale / Role | Font Family | Desktop Size | Mobile Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Large** (Hero) | Serif | `48px` | `32px` | Bold (`700`) | `56px` | `-0.02em` |
| **Headline Medium** | Serif | `32px` | `24px` | Semi-Bold (`600`) | `40px` | Normal |
| **Headline Small** | Serif | `24px` | `20px` | Semi-Bold (`600`) | `32px` | Normal |
| **Body Large** | Sans-Serif | `18px` | `16px` | Regular (`400`) | `28px` | Normal |
| **Body Medium** (Standard) | Sans-Serif | `16px` | `14px` | Regular (`400`) | `24px` | Normal |
| **Label Medium** (CTAs/Menu) | Sans-Serif | `14px` | `14px` | Semi-Bold (`600`) | `20px` | `0.05em` |
| **Label Small** (Micro Text) | Sans-Serif | `12px` | `12px` | Medium (`500`) | `16px` | Normal |

---

## 4. Spacing, Layout, & Grid

*   **Grid System**: 12-column adaptive layout on desktop, transforming to a fluid grid on mobile devices.
*   **Max Width**: `1280px` (`max-w-container-max`)
*   **Side Margins**: 
    *   *Desktop*: `80px` (`px-margin-desktop`)
    *   *Mobile*: `20px` (`px-margin-mobile`)
*   **Gutter Width**: `24px`
*   **Incremental Spacing Scale**: Base unit is `4px`.
    *   Component margins and paddings should utilize multiples of 4px (e.g., `8px`, `16px`, `24px`, `32px`, `48px`).

---

## 5. UI Elements & Micro-Animations

### Shimmer Button Hover Effect
Buttons use a diagonal shimmer transition to evoke high-end polish:
```css
.shimmer-btn {
    position: relative;
    overflow: hidden;
}
.shimmer-btn::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
        to right, 
        rgba(255,255,255,0) 0%, 
        rgba(255,255,255,0.3) 50%, 
        rgba(255,255,255,0) 100%
    );
    transform: rotate(30deg) translate(-100%, -100%);
    transition: all 0.6s ease;
}
.shimmer-btn:hover::after {
    transform: rotate(30deg) translate(100%, 100%);
}
```

### Ambient Surface Elevation
Card modules use a subtle, spread-out shadow combined with a gentle translation upward when hovered:
```css
.ambient-shadow-hover {
    transition: all 0.3s ease-in-out;
}
.ambient-shadow-hover:hover {
    box-shadow: 0px 12px 32px rgba(10, 31, 68, 0.06);
    transform: translateY(-4px);
}
```

### Entry Transitions
Content sections are revealed smoothly using an intersection observer adding the `.is-visible` class:
```css
.fade-in-up {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}
.fade-in-up.is-visible {
    opacity: 1;
    transform: translateY(0);
}
```

---

## 6. Interactive WebGL Background Shader

The hero section features a background canvas (`#glcanvas`) rendering a fluid WebGL gradient using the primary navy (`#0a1f44`), deeper navy (`#06122a`), and gold highlights (`#C5A059`).

### Fragment Shader Code
```glsl
precision highp float;

varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

void main() {
    vec2 uv = v_texCoord;
    vec2 m = u_mouse / u_resolution;
    
    // Slow, fluid motion
    float time = u_time * 0.15;
    
    // Create multiple layers of noise/waves
    float wave1 = sin(uv.x * 3.0 + time + m.x * 2.0) * 0.5 + 0.5;
    float wave2 = sin(uv.y * 4.0 - time * 1.2 + m.y * 1.5) * 0.5 + 0.5;
    float wave3 = sin((uv.x + uv.y) * 2.5 + time * 0.8) * 0.5 + 0.5;
    
    float fluid = (wave1 + wave2 + wave3) / 3.0;
    
    // Color mapping
    vec3 color1 = vec3(0.039, 0.122, 0.267);     // Primary Navy (#0a1f44)
    vec3 color2 = vec3(0.024, 0.071, 0.165);     // Deeper Navy (#06122a)
    vec3 highlight = vec3(0.773, 0.627, 0.349);  // Warm Gold (#C5A059)
    
    // Mix base colors
    vec3 finalColor = mix(color1, color2, fluid);
    
    // Add subtle gold glints based on movement/time
    float glint = pow(fluid, 8.0) * 0.15;
    finalColor += highlight * glint;
    
    // Darken edges for vignette depth
    float vignette = 1.0 - length(uv - 0.5) * 0.5;
    finalColor *= vignette;
    
    gl_FragColor = vec4(finalColor, 1.0);
}
```

---

## 7. Web Page Structure

To recreate the page, organize your markup into the following sections:

1.  **Header (`<header id="main-nav">`)**
    *   *Layout*: Sticky top nav bar, height `80px` (`h-20`). Background transitions to translucent `bg-surface/90` with `backdrop-blur-md` on scroll.
    *   *Left*: Company logo (styled with subtle `rounded-sm` outline) and text brand mark "Delhi Financial Services".
    *   *Center*: Main links using `font-label-md` and muted text color: *Wealth*, *Life*, *Corporate*, *Institutional*, *Private*.
    *   *Right*: Search toggle icon and high-contrast "Client Login" button featuring `.shimmer-btn`.

2.  **Hero Section (`<section>`)**
    *   *Layout*: Full screen minimum height (`min-h-[90vh]`), vertically centered container.
    *   *Background*: WebGL canvas element absolute-positioned behind content.
    *   *Content*: Centered/Left-aligned column with:
        *   `H1` Display headline: *"Protect What Matters Most. Build the Future You Deserve."*
        *   `P` Descriptive body: *"Personalized insurance and financial planning..."*
        *   `Buttons Group`: Two primary CTAs: *"Book a Free Consultation"* (prestige gold background) and *"Get My Financial Plan"* (transparent white-bordered ghost button).

3.  **Services Section (`<section>`)**
    *   *Layout*: Clean grid containing 6 service cards.
    *   *Components*: Cards with default `bg-surface-container-lowest` and 1px `border-outline-variant`. On hover, the border transitions to prestige gold (`hover:border-secondary`) with an `.ambient-shadow-hover` elevation.
    *   *Offerings*:
        1.  *Life Insurance*
        2.  *Health Insurance*
        3.  *Retirement Planning*
        4.  *Wealth Management*
        5.  *Child Education*
        6.  *Tax-Efficient Strategies*

4.  **"Built Around You" Feature Section (`<section>`)**
    *   *Layout*: Split 2-column container.
    *   *Left Column*: Architectural framing block holding a premium photography image (meeting room, dark wood conference table, natural sunlight pouring in through floor-to-ceiling windows).
    *   *Right Column*: Editorial header with checklist items using thin gold checks:
        *   *Personalized Recommendations*
        *   *Long-Term Partnership*
        *   *Transparent Guidance*
        *   *Comprehensive Planning*

5.  **Process Path Section (`<div class="reveal-section">`)**
    *   *Layout*: 4-step horizontal process timeline with a subtle connecting background line on desktop.
    *   *Steps*:
        1.  *Discovery* (Financial overview consultation)
        2.  *Strategy* (Bespoke wealth layout plan)
        3.  *Implementation* (Precise trade/insurance execution)
        4.  *Review* (Ongoing adjustment and check-ins)

6.  **CTA Banner (`<section>`)**
    *   *Layout*: High-contrast deep primary background with a subtle overlay dot grid (`background-size: 24px 24px`).
    *   *Action*: Single primary CTA button *"Schedule Consultation"* with strong spacing and hover transition.

7.  **Footer (`<footer>`)**
    *   *Layout*: Multi-column grid containing compliance texts, legal disclosures, compliance links (*Privacy Policy*, *Terms of Service*, *Regulatory Disclosures*), and resource links (*Grievance Redressal*, *Compliance*, *Sitemap*).
