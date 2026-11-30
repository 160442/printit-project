# DESIGN_SYSTEM.md — Print It

## 1. Purpose

This document defines the design guidelines for the Print It frontend, with a focus on the Services feature.

It combines three sources:

- **Figma Design:** visual specifications, colors, typography, and screen layouts.
- **Auth implementation:** existing shared components, styles, and conventions.
- **FigJam User Flow:** functional steps and user journeys.

The goal is to keep Services visually consistent with the product while remaining compatible with the existing Auth implementation and future branch integration.

---

## 2. Source of Truth

| Area | Reference |
|---|---|
| Visual design | Figma Design file |
| User journeys | FigJam board |
| Existing shared components | `features/auth` and `shared` |
| Current global styles | `src/styles/globals.css` |
| Services implementation | `src/features/services` |

**Important:** Figma represents the intended design. Auth represents the currently implemented shared UI baseline. Differences between them must be reviewed before changing shared styles or components.

---

## 3. Color System

### 3.1 Figma colors

The following values were extracted from the Home page frame (`2:2`) in Figma.

| Token | Color |
|---|---|
| Secondary 100 | `#3B1D55` |
| Primary 100 | `#FFCC05` |
| Secondary 80 | `#553D6A` |
| Secondary 60 | `#6F5D7F` |
| Secondary 20 | `#A49EA9` |
| Primary 20 | `#CBC199` |
| Neutral | `#F2F4FA` |

These are verified Figma values, not a claim that every screen has these variables explicitly bound.

### 3.2 Existing Auth colors

The current Auth implementation in `src/styles/globals.css` includes:

| Purpose | Current value |
|---|---|
| Brand purple | `#3b1d55` |
| Brand yellow | `#ffcc09` |
| Muted foreground | `#5e4d73` |
| Light background | `#f2f4fa` |

### 3.3 Differences to resolve

| Token | Figma | Auth |
|---|---|---|
| Purple | `#3B1D55` | `#3b1d55` |
| Yellow | `#FFCC05` | `#ffcc09` |
| Secondary text | `#6F5D7F` | `#5e4d73` |
| Background | `#F2F4FA` | `#f2f4fa` |

The purple and background values match. The yellow and secondary text values differ.

**Implementation rule:** Do not modify global tokens or Auth styles silently. Confirm whether Services should use the exact Figma values locally or reuse the existing Auth tokens.

---

## 4. Typography

### Figma typography

Font family: **GE SS Two**

| Style | Weight | Size | Line height |
|---|---:|---:|---:|
| Body 5 | 500 | 13px | 1.45 |
| Body 4 | 500 | 16px | 1.45 |
| Body 3 | 500 | 19px | 1.45 |
| Body 2 | 500 | 23px | 1.45 |
| Title 6 Bold | 700 | 19px | 1.45 |
| Title 5 Bold | 700 | 23px | 1.45 |
| Title 3 Bold | 700 | 33px | 1.45 |
| Title 2 Bold | 700 | 39px | 1.45 |
| Title 1 Bold | 700 | 47px | 1.45 |

### Existing Auth typography

Auth currently imports Geist Variable and uses IBM Plex Sans Arabic as a fallback.

**Note:** The Figma font and the current Auth font setup are not identical. Confirm font availability and the intended shared font before changing the global font configuration.

---

## 5. Existing Shared Components

The following components have been identified in the existing project:

### UI components

- `src/shared/components/ui/button.tsx`
- `src/shared/components/ui/buttonVariants.ts`
- `src/shared/components/ui/input.tsx`
- `src/shared/components/ui/textarea.tsx`
- `src/shared/components/ui/select.tsx`
- `src/shared/components/ui/label.tsx`
- `src/shared/components/ui/card.tsx`
- `src/shared/components/ui/fieldStyles.ts`

### Form components

- `src/shared/components/form/FormField.tsx`
- `src/shared/components/form/PasswordInput.tsx`

### Layout components

- `src/shared/components/layout/BrandLogo.tsx`
- `src/shared/components/layout/Container.tsx`
- `src/shared/components/layout/HeaderControls.tsx`

### Styling utilities

- `src/styles/globals.css`
- `cn()` utility imported in the existing code from `@/shared/lib/utils`

### Usage conventions

- Use existing shared components where they fit the required design.
- Use `cn()` to combine component classes and conditional styles.
- Follow the existing CVA pattern for component variants.
- Prefer reusing existing form components rather than creating duplicate implementations.
- Do not modify Auth components as part of the Services feature.

---

## 6. Styling Conventions

The existing implementation uses:

- Tailwind CSS v4.
- Shadcn-style component patterns.
- CSS variables for theme values.
- `className` for component styling.
- CVA for reusable variants.
- `cn()` for merging classes.

Services should follow these conventions to remain compatible with the existing project.

Do not introduce a separate styling framework or duplicate shared UI components without a clear reason.

---

## 7. Services User Flows

Based on the FigJam board, Services includes two main flows.

### Flow A — Custom part from an image

1. Upload an image.
2. Validate image clarity.
3. Enter measurements.
4. Validate measurements.
5. Select material and color.
6. Preview the design and price.
7. Approve the preview.
8. Add the item to the cart.

### Flow B — Ready-made part

1. Browse the parts library.
2. Select a part.
3. View its details.
4. Add it to the cart.

### Checkout flow

1. Review cart items.
2. Enter or confirm delivery address.
3. Sign in or register using phone number and OTP.
4. Select payment method:
   - Electronic payment.
   - Cash on delivery.
5. Confirm the order.
6. Track order progress.
7. Rate the order.
8. Reorder when needed.

These are functional flow requirements, not a replacement for the detailed Figma screen designs.

---

## 8. Figma Screen Inventory

The following frames were identified in the Figma Design file:

| Screen | Node ID | Dimensions |
|---|---|---|
| Home page | `2:2` | 1440 × 2917 |
| Shopping cart | `2:34` | 1440 × 919 |
| Sign-in and verification | `2:38` | 1440 × 919 |
| Login | `4:6` | 1440 × 965 |
| Register | `4:126` | 1440 × 936 |
| Delivery and payment | `2:42` | 1440 × 1231 |
| Purchase confirmation | `2:46` | 1440 × 919 |
| My orders | `2:54` | 1440 × 1173 |
| Track order | `2:58` | 1440 × 1172 |
| Help | `2:62` | 1440 × 1335 |

These dimensions describe the Figma frames. They should not be treated as fixed responsive implementation dimensions.

---

## 9. Implementation Guidelines

When implementing Services:

1. Inspect the relevant Figma screen before writing its UI.
2. Reuse existing shared components whenever appropriate.
3. Follow the current project structure and import conventions.
4. Keep Services code inside its feature directory unless a genuinely shared component is needed.
5. Avoid modifying Auth or its behavior.
6. Avoid changing global styles without an agreed design-system decision.
7. Keep components focused and files reasonably sized.
8. Ensure responsive behavior rather than reproducing desktop dimensions as fixed widths.
9. Preserve compatibility with the existing application and future branch integration.

---

## 10. Open Design Decisions

The following points require confirmation before implementation:

- Should Services use Figma's exact yellow `#FFCC05`, or the existing Auth yellow `#ffcc09`?
- Should Services use Figma's `#6F5D7F` secondary text color, or the existing Auth value `#5e4d73`?
- Is GE SS Two available and approved as the application's shared font, or should the current Auth font setup remain?
- Should any additional Figma-specific values be added to the global design tokens, or kept local to Services?

Until these decisions are confirmed, preserve the existing shared implementation and avoid silently changing its design tokens.

---

## 11. References

- Figma Design: `https://www.figma.com/design/88oQg4VgaBFggBOfgqQ3GH/print-it`
- FigJam User Flow: `https://www.figma.com/board/NXPGpebL6VfjDF5Ift0zCQ/Print-it`

