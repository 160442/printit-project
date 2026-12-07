# Print-it — Design System

**Version:** 1.0  
**Status:** Consolidated Documentation — Based on Inspected Figma Screens  
**Project:** Print-it  
**Purpose:** A unified reference for the visual design specifications, components, and implementation guidelines.

---

## 1. Introduction

This document consolidates the design specifications used across the Print-it project, based on the Figma screens and frames inspected.

It covers:

- Colors and typography.
- Page dimensions and container layouts.
- Spacing, borders, and corner radii.
- Buttons, form fields, and reusable components.
- Images, icons, and decorative elements.
- Component states and interactions.
- Visual differences between the website and custom request flow.
- Design inconsistencies and unresolved decisions.

### Documentation conventions

- **Documented:** A value or property directly observed and recorded from the design.
- **Approximate:** A visually estimated or approximately extracted measurement.
- **Unresolved:** Insufficient evidence is available to establish a definitive specification.
- Placeholder content must not be treated as approved default data.
- Components or states must not be invented merely to complete the documentation.

---

# 2. Design System Structure

Two distinct visual groups were identified during the screen inspection:

| Group | Usage | Primary Colors |
|---|---|---|
| Website UI | Public website pages | Purple / Yellow |
| Custom Request Flow | Request workflow screens | Navy / Gold |

These groups are documented separately until it is confirmed whether the differences are intentional or result from different design versions.

---

# 3. Design Tokens

## 3.1 Website Colors

| Proposed Token | Observed Value | Usage |
|---|---|---|
| `website.primary` | `#3B1D55` | Primary purple, headings, dark backgrounds |
| `website.accent` | `#FFCC09` | Buttons and highlighted elements |
| `website.accent-alt` | `#FFCC05` | Yellow shade observed on some screens |
| `website.white` | `#FFFFFF` | Text and backgrounds |
| `website.soft-bg` | `#F2F4FA` | Card and input backgrounds |
| `website.promo-bg` | Approximately `#E7E3ED` | Promotional section background |

**Note:** `#FFCC09` and `#FFCC05` are two distinct values. They should not be merged into one token until their original Figma values and intended usage are verified.

## 3.2 Custom Request Flow Colors

| Proposed Token | Observed Value | Usage |
|---|---|---|
| `request.primary` | `#14243C` | Primary navy |
| `request.accent` | `#C7A45B` | Gold accent |
| `request.text` | Unresolved | Primary text color |
| `request.surface` | Unresolved | Card backgrounds |
| `request.border` | Unresolved | Input and card borders |

Additional colors must not be inferred from the primary palette. They need to be extracted from the actual Figma elements.

## 3.3 Typography

| Property | Specification |
|---|---|
| Font family | `DIN Next LT Arabic` |
| Observed weights | Regular, Medium, Bold |
| Usage | Arabic body text, headings, and navigation |

### Typography Scale — Website and Request Flow

| Usage | Font Size | Line Height | Weight |
|---|---:|---:|---|
| Main headings across website and request flow | 60px | 75px | Bold |
| Section headings in request flow | 24px | 32px | Bold |
| Body text | 16px | 24px | Context-dependent |
| Navigation elements | 14px | 20px | Context-dependent |
| Small text | 12px | 16px | Context-dependent |

Other sizes between 13px and 47px were also observed. Therefore, 60px must not be treated as the universal heading size. Each component should follow its screen-specific specification.

---

# 4. Layout & Spacing

## 4.1 Containers

| Property | Observed Value | Scope |
|---|---:|---|
| Container width | 1024px | Request flow |
| Vertical padding | 64px | Request flow |
| Horizontal padding | 20px | Request flow |
| Step indicator width | 984px | Request flow |

These values apply to the inspected layouts where they were observed. They should not automatically be applied to every website page.

## 4.2 Spacing

The following spacing values were observed across the request flow:

`10 / 12 / 16 / 20 / 24 / 26 / 28 / 32 / 38 / 104px`

This is a list of observed values, not yet a finalized spacing scale.

Do not automatically replace these values with multiples of 4 or 8. Each value should be reviewed in its actual context before being established as a design token.

## 4.3 Border Radius

Observed values:

`4 / 5 / 6 / 8 / 12 / 14 / 24px`

Values vary depending on the element. There is currently insufficient evidence to establish a universal radius rule for every component type.

## 4.4 Page Dimensions

The following dimensions represent Figma frame sizes, not necessarily actual browser viewport or rendered page dimensions.

| Screen | Dimensions |
|---|---:|
| About Us | 1280 × 1478px |
| Request Type Selection — Default | 1280 × 1419px |
| Request Type Selection — Selected | 1280 × 1419px |
| Photo Upload | 1280 × 1455px |
| Photo Added | 1280 × 1595px |
| Measurements | 1280 × 1701px |
| Measurements with Warning | 1280 × 1777px |
| Material & Color | 1280 × 1573px |
| Material Selected | 1280 × 1573px |
| Request Review | 1280px — height not confirmed here |
| Request Success | 1280 × 1442px |
| Empty Cart | 1280 × 1080px |
| Contact Us | 1280 × 1501px |
| Services | 1280 × 3333px |
| Print it Library | 1280 × 1905px |
| Login | 1440 × 655px |
| Registration | 1440 × 718px |
| Email Verification | 1440 × 655px |
| Home Final | 1440 × 3818px |
| Order | 1440 × 2640px |

---

# 5. Shared Components

## 5.1 Header

The Header appears across the public website pages.

Observed navigation elements on the homepage:

- Home.
- Product Library.
- How It Works.
- Help.
- Cart.
- "Request Your Part" button.

A top announcement bar also appears with:

- "Every part deserves another chance. Every idea deserves a place in reality."
- `From You, To You ↗`

### Dimensions

Home Final:

- Announcement bar: 32px.
- Header: 80px.

Other inspected pages show a Header height of 90px.

**Unresolved:** Hover, Active, Sticky states, logo dimensions, and navigation icon dimensions.

## 5.2 Footer

The Footer is a reusable component across the website.

### Dimensions

- Observed height: approximately 405px.
- Inner container: 1168 × 276px.
- Padding: `64px 56px 24px`.
- Four columns, approximately 262px each.

### Colors & Typography

| Element | Specification |
|---|---|
| Background | `#3B1D55` |
| Column headings | `#FFCC09` |
| Heading size | 16px Bold |
| Links and text | White, 14px Regular |
| Disclaimer | 12px |
| Copyright | Approximately 12px |

### Content Structure

**Column 1 — Discover Print it**

- Our Services.
- Ready-made Products.
- Gift Collection.
- How It Works.

**Column 2 — Let Us Help**

- Request a Custom Part.
- Track Your Order.
- FAQs & Contact.
- Our Story.

**Column 3 — Stay Connected**

- Contact details and official social media accounts will be added at launch.
- "Tell Us About Your Idea" link.

**Brand Column**

- Print it logo.
- "From your imagination to your hands. A second chance for every part, and a beginning for every idea."
- `From You, To You`

### Footer Bottom Content

"Interactive Demo Version · No actual payments or production orders"

`© 2026 Print it — From Imagination to Reality`

---

# 6. Website Components

## 6.1 Hero Section

Home Final specifications:

- Section height: 538px.
- Main image: 522 × 522px.
- Main heading:
  - "Missing a Part?"
  - "It's Not the End. Give Your Things a New Life."
- Heading size: 47px Bold.
- Heading color: `#3B1D55`.
- Description: 19px Medium.
- Supporting text: 14px Regular.

Buttons:

- "Explore the Library ←"
- "Request a Custom Part ←"

Button dimensions:

- 160 × 40px.
- Border radius: 4px.

Decorative element:

- "From Your Imagination to Your Hands".
- Yellow star elements.

## 6.2 Service Cards

Homepage service overview:

- Number of cards: 3.
- Card dimensions: 384 × 360px.
- Background: `#F2F4FA`.
- Border radius: 8px.
- Headings: 24px Bold.
- Descriptions: 16px Regular.

Services:

1. **Replacement Parts, A New Life**
   - "Broken handle? Missing button? We create a replacement so you don't have to give up on the original item."

2. **Gifts That Reflect Their Owners**
   - "Gift boxes, names, and characters with details you choose yourself."

3. **Your Idea, Transformed into 3D**
   - "From a sketch on paper to a model you can hold and develop."

## 6.3 Professional Service Cards

Professional services section:

- Section height: 816px.
- Section heading: 47px Bold.
- Description: 16px Medium.
- Four cards arranged in two rows.
- Card corner radius: approximately 38px.
- Images and icons inside the cards.
- Yellow glow effect visible in the design.
- Circular yellow arrows: 48 × 48px.

Services:

1. Custom Gift Boxes.
2. Repairing Devices and Missing Parts.
3. Design a Part for Me.
4. Rare Spare Parts and Prosthetics.

Observed typography:

- Headings: 22–25px.
- Descriptions: 17px Medium.
- Badges: 12px Bold.

## 6.4 How It Works

- Section height: 392px.
- Background: `#3B1D55`.
- Heading: 48px Bold.
- Four cards.
- Card dimensions: 292 × 192px.
- Border radius: 8px.
- Icon container: 44 × 44px, yellow background.
- Icon container radius: 12px.
- Step heading: 20px Bold.
- Description: 14px Regular.
- Step number: 36px Bold, yellow.

Steps:

1. **Photograph Your Part or Idea**
   - Clear photos from multiple angles, even if it's just a sketch on paper.

2. **Let's Get the Measurements**
   - Our measurement assistant guides you step by step.

3. **Choose the Details and Review Them**
   - Material, color, and initial estimate before production.

4. **We Print It, and It Becomes Yours**
   - Once final approval is received, the manufacturing process begins.

## 6.5 Product Cards

Homepage product library section:

- Number of cards: 4.
- Card dimensions: 280 × 352px.
- Image area: 248 × 216px.
- Information area: 248 × 92px.
- Border radius: 8px.
- Category: 14px.
- Product name: 20px Bold.
- Price: 14px.

### Content Inconsistency

The text content appears duplicated across all four cards:

- Category: "Replacement Parts".
- Name: "A Handle... A New Chance".
- Price: "Price After Specifications Review".

However, some image or button element names refer to different products:

- A Gear That Completes the Story.
- Organize Your Desk.
- A Different-Style Vase.

The duplicated text must not be treated as final product data until the design is corrected or the intended content is confirmed.

---

# 7. Custom Request Flow

## 7.1 Flow Structure

The request flow consists of four main steps, with a step indicator whose observed width is 984px.

Shared components include:

- Stepper.
- Form Fields.
- Selection Chips.
- Information Panels.
- Navigation Buttons.
- Validation and Warning States.
- Photo Upload Components.
- Measurement Input Components.

### Screens and States

| Stage | Screen | State |
|---|---|---|
| Request Type | Default | No selection |
| Request Type | Selected | Request type selected |
| Photos | RequestPhotosStep | Photo upload |
| Photos | Photo Added | Image added |
| Measurements | RequestMeasurementsStep | Measurement input |
| Measurements | Measurement Warning | Warning displayed |
| Specifications | RequestSpecificationsStep | Usage and material details |
| Specifications | Material Selected | Material/color selected |
| Review | Review | Review request details |
| Success | Success | Local demo saved |

## 7.2 Request Type Selection

Two inspected screens:

- Default: `1280 × 1419px`.
- Selected: `1280 × 1419px`.

These represent two states of the same component, not two independent pages.

**Unresolved:** Detailed option labels, card dimensions, border colors in both states, and selection-to-navigation behavior.

## 7.3 Photo Upload

Related implementation component:

`RequestPhotosStep`

Related component:

`RequestPhotoUploader`

Observed screen dimensions:

- Photo Upload: `1280 × 1455px`.
- Photo Added: `1280 × 1595px`.

Observed content and fields:

- Part information.
- Brand/model — optional field.
- Front-facing photos.
- Installation photos.
- Additional photos.
- Upload guidelines.
- Upload and validation states.
- Navigation within a four-step wizard.

The empty state and photo-added state must remain distinct.

**Unresolved:** Maximum number of photos, file size limits, accepted formats, and thumbnail dimensions.

## 7.4 Measurements

Related implementation component:

`RequestMeasurementsStep`

Screens:

- Measurements: `1280 × 1701px`.
- Measurements with Warning: `1280 × 1777px`.

Observed specifications:

- Support for mm and cm units.
- Length, width, and height fields.
- Optional mounting distance.
- Measurement guidelines.
- Option to request team assistance.
- Navigation and validation states.
- Relationship between measurements and uploaded images.

The following values appear as illustrative values in the design:

| Field | Displayed Value |
|---|---:|
| Length | 120 |
| Width | 32 |
| Height | 24 |
| Mounting Distance | 100mm |

These are visual examples, not confirmed default form values.

The regular measurements screen must be distinguished from the warning state, which has its own layout.

## 7.5 Usage, Material & Color

Related implementation component:

`RequestSpecificationsStep`

Screens:

- Material & Color: `1280 × 1573px`.
- Material Selected: `1280 × 1573px`.

Observed information:

- Part usage description.
- Usage conditions.
- Quantity.
- Color.
- Suggested material.
- Suggested material explanation.

The following material appeared:

`PETG — Initial Selection`

**Note:** The FigJam flow mentions material and color selection, but the inspected screen does not show a complete and clearly defined list of materials. Additional material options must not be invented.

## 7.6 Request Review

Frame: `363:6781`

Observed content:

- Heading: "Let's Make Sure Everything Is Correct."
- Review of form fields.
- Image review.
- Price and duration information.
- "Save Demo Request" button.
- Back button.

Observed colors:

- Purple: `#3B1D55`.
- Yellow: `#FFCC09`.
- Font: DIN Next LT Arabic.

## 7.7 Request Success

Frame: `363:6946`

Dimensions: `1280 × 1442px`.

Observed text:

- "It Doesn't Take Experience. It Takes an Idea."
- "Let's Make It Together."
- "Your Idea Is Ready for the Next Step!"

Disclaimer:

"This demo summary has been saved on this device only. No production request was submitted and no payment was made."

Displayed demo reference:

`LOCAL-388934`

Button:

"Start a New Idea"

Footer follows the shared website design.

---

# 8. Authentication Components

## 8.1 Login

Frame: `363:11762`

Dimensions: `1440 × 655px`.

### Layout

- Main container: 873 × 393px.
- Login card: 480 × 393px.
- Welcome panel: 369 × 393px.

### Login Card

- Background: White.
- Border radius: 16px.
- Padding: 24px.
- Gap: 16px.
- Heading: 27px Bold.
- Description: 13px Medium.

Fields:

- Full Name.
- Password.

Input dimensions:

- 432 × 40px.
- Background: `#F2F4FA`.
- Border: `#A49EAA`.
- Border width: 0.5px.
- Border radius: 4px.

Button:

- "Continue and Send Verification Code".
- 432 × 49px.
- Color: `#FFCC05`.
- Text: 16px Medium.

Link:

"Don't have an account yet? Create a New Account"

### Welcome Panel

Background: `#3B1D55`.

Content:

- "Welcome Back to"
- "The Engineering Printing Platform"
- "Sign in to track your printed parts, review dimensions, and reorder previous designs."

Benefits:

- 0.1mm Precision.
- Industrial Materials.
- Direct Shipping.

### Design Inconsistency

The description refers to entering an email address, while the visible field label says "Full Name". The intended field must be confirmed before implementation.

## 8.2 Registration

Frame: `436:3778`

Dimensions: `1440 × 718px`.

### Layout

- Main container: 873 × 584px.
- Form card: 480 × 584px.
- Welcome panel: 369 × 476px.

### Form

- Visible heading: "Login".
- Visible description: Login description.
- Number of fields: 5.
- Outer field dimensions: 432 × 65px.
- Inner input dimensions: 432 × 40px.
- Background: `#F2F4FA`.
- Border: `#A49EAA`.
- Border radius: 4px.

Visible labels:

- "Full Name".
- "Full Name".
- "Password".
- "Password".
- "Password".

Checkbox:

"I agree to the Terms of Use and Privacy Policy"

Visible state: Unchecked.

Button:

- "Create Account".
- 432 × 49px.
- `#FFCC05`.

Link:

"Already have an account? Log In"

### Design Inconsistencies

- The page heading still says "Login".
- The description still refers to logging in.
- Field labels are repeated and unclear.

These elements must be corrected before the registration screen is considered finalized.

## 8.3 Email Verification

Frame: `363:11793`

Dimensions: `1440 × 655px`.

### Layout

- Main container: 918 × 393px.
- Verification card: 525 × 393px.
- Welcome panel: 369 × 393px.

### Verification Card

Heading:

"Verify Your Email Address"

Size: 27px Bold.

Description:

"Enter the 6-digit code we sent to"

An email address appears as an example in the design, alongside the link:

"Edit Email"

### OTP Inputs

- Number of fields: 6.
- Each field: 56 × 56px.
- Gap: 20px.
- Background: `#F2F4FA`.
- Border radius: 4px.
- First field is active with a `#3B1D55` border.

Timer:

"You can resend the code in 00:59"

Button:

"Verify and Continue"

- 474 × 49px.
- Color: `#FFCC05`.

Link:

"Back to Login"

### Welcome Panel

- "One Step Away From"
- "The Engineering Printing Platform"
- "We keep your account secure. Verify your email to continue to your orders and designs."

Benefits:

- 0.1mm Precision.
- Industrial Materials.
- Direct Shipping.

The email displayed in the design must not be treated as a default value.

---

# 9. Additional Website Pages

## 9.1 About Us

Dimensions: `1280 × 1478px`.

This screen is part of the inspected website pages. However, detailed specifications for its internal components, text, and section colors are not fully available in the current documentation.

No details should be inferred from the page name alone.

## 9.2 Empty Cart

Frame: `363:7080`

Dimensions: `1280 × 1080px`.

Content:

- Introductory text: "Your Lovely Details Belong Here"
- Heading: "Your Cart."
- Message: "Your cart is still empty. How about finding something for yourself?"
- Button: "Explore Products"

Footer follows the shared website design.

## 9.3 Contact Us

Frame: `363:7175`

Dimensions: `1280 × 1501px`.

### Main Content

Height: 971px.

### Main Section

- Section height: 779px.
- Introductory text: "Every Question Is the Beginning of an Idea."
- Size: 14px Regular.
- Main heading: "Talk to Us. We're Listening."
- Size: 60px Bold.
- Color: `#3B1D55`.
- Form description: 14px Regular.

### Form Fields

- "Your Name"
- "Your Email"
- "What's on Your Mind?"
- Message placeholder: "Tell us a little more (at least 10 characters)"

Button:

"Save Message Locally"

- Size: 16px Bold.
- White text.

The form is a local demo. It must not be assumed to submit data to an actual service.

### FAQ

Heading:

"Your Answer Might Be Here."

- Size: 30px Bold.

Six questions:

1. What is 3D printing?
2. What should I prepare before requesting a part?
3. How do I choose the material?
4. How long does printing take?
5. Can any broken part be reproduced?
6. How can I track my order?

Question specifications:

- Text: 16px Bold.
- Expand icon: +, 24px Bold.

### CTA

- Background: `#FFCC09`.
- Height: 192px.
- Vertical padding: 56px.

Content:

- "Have an Idea? Missing a Part?" — 14px Regular.
- "Leave the Rest to Us." — 48px Bold.

Button:

- "Let's Print It".
- 16px Bold.
- White text.
- Background: `#3B1D55`.

## 9.4 Services Page

Frame: `363:8174`

Dimensions: `1280 × 3333px`.

### Page Structure

| Section | Height |
|---|---:|
| Announcement Bar | 32px |
| Header | 90px |
| Main Content | 2807px |
| CTA | 192px |
| Footer | 405px |

Heading:

"Six Services, One Idea: From Your Imagination to Your Hands."

- 60px Bold.
- Color: `#3B1D55`.

### Service Cards

- Number of cards: 6.
- Approximate dimensions: 1168 × 385px.
- Border: `#3B1D55` at 20% opacity.
- Two-column internal layout.
- Each column: approximately 568px.
- Image border radius: 25px.

Services:

1. For Home and Old Devices — "Replacement Parts, A New Life".
2. For Birthdays and Graduations — "Gifts That Reflect Their Owners".
3. For Creators and Students — "Your Idea in Three Dimensions".
4. For Events and Seasons — "A Story for Every Season".
5. For Workshops and Technicians — "Parts That Keep Your Work Going".
6. For Qualified Specialists Only — "Precision That Supports Specialists".

Button on each card:

"Tell Us What You Need"

CTA and Footer follow the shared website pattern.

## 9.5 Print it Library

Frame: `363:8667`

Dimensions: `1280 × 1905px`.

### Page Structure

| Section | Height |
|---|---:|
| Announcement Bar | 32px |
| Header | 90px |
| Main Content | 1375px |
| CTA | 192px |
| Footer | 405px |

### Headings

- "Print it Library" — 14px Regular.
- "Ready-Made Parts for Your Ideas." — 60px Bold.
- Description: "An illustrative collection, not actual inventory. Prices and availability are determined after reviewing the request." — 14px Regular.
- "6 Models" — 14px Regular.

### Library Controls

- Search placeholder: "What are you looking for?"
- Sort: "Recommended Order".
- Category: "All".

### Products

1. "A Handle... A New Chance" — Replacement Parts.
2. "A Vase with a Different Touch" — Home.
3. "Organize Your Desk" — Home.
4. "A Gear That Completes the Story" — Workshops.
5. "A Gift with Your Name" — Gifts.
6. "A Custom-Fit Cover" — Replacement Parts.

Each product displays:

- "Price After Specifications Review".
- "Illustrative Model".

There are no confirmed fixed prices or actual inventory levels.

## 9.6 Homepage — Home Final

Frame: `422:1132`

Dimensions: `1440 × 3818px`.

### Page Structure

| Section | Height |
|---|---:|
| Announcement Bar | 32px |
| Header | 80px |
| Hero | 538px |
| Service Overview | 492px |
| Professional Services | 816px |
| How It Works | 392px |
| Product Library | 511px |
| Promotional Section | 440px |
| Footer | 405px |

Hero, services, How It Works, products, and Footer specifications are documented in the previous sections.

### Promotional Section

Frame: `363:7685`

- Section height: 440px.
- Inner card: 1240 × 384px.
- Horizontal margin: 100px.
- Top margin: 28px.
- Background: approximately `#E7E3ED`.
- Border radius: 24px.
- Heading: "A Small Thing, with a Big Meaning." — 48px Bold.
- Description: "A name, a memory, a favorite character... We bring together the details that matter to them in one gift box." — 18px Regular.
- Button: "Explore the Library" — 160 × 40px.
- Image: Purple gift box with a gold ribbon, occupying 580 × 384px.

## 9.7 Order

Frame: `451:4028`

Dimensions: `1440 × 2640px`.

### Frame Status

The inspected frame contains:

- An entirely empty area from the top of the page to the Footer.
- Footer begins at Y = 2235px.
- Footer height: approximately 404.8px.
- The parent frame contains the Footer as its only direct child.

**Conclusion:** This frame does not contain a completed order page, request form, fields, or action buttons that can be documented.

The Order screen must be treated as incomplete or awaiting design confirmation. An order form must not be invented based solely on the frame name.

---

# 10. Images, Icons & Decorative Elements

## 10.1 Images

Actual images were observed inside Figma through Image Fills, including:

- Hero image.
- Service card images.
- Product images.
- Gift box image in the promotional section.

The original Figma assets should be used during implementation rather than unrelated stock images or visually similar replacements.

Examples of observed Image Fill IDs:

- `363:7396`
- `363:7418`
- `363:7444`
- `387:2620`
- `387:2600`
- `387:2661`
- `387:2640`

These IDs are references to elements inside the Figma file, not image filenames.

## 10.2 Icons

Icons appear in:

- How It Works steps.
- Service cards.
- Arrow buttons.
- Navigation elements.
- Cart and profile elements.

The exact icon library, all icon names, and their detailed dimensions have not yet been confirmed.

Icons should not be replaced with another library without checking the original visual design.

## 10.3 Supporting Elements — Not Independent Screens

The following elements are Components or Assets, not standalone pages:

- `ProductCard`
- `Logo`
- `cart 1`
- `profile 1`
- `pattern-20 1`

---

# 11. States & Interaction

## 11.1 Documented States

| Component | State |
|---|---|
| Request Type Selection | Default |
| Request Type Selection | Selected |
| Photo Upload | Empty / Photo Added |
| Measurements | Normal / Warning |
| Material & Color | Default / Selected |
| Registration | Checkbox Unchecked |
| OTP Verification | Active Input |
| Cart | Empty |
| Request Saving | Success — Local Demo |

## 11.2 Unresolved Interaction Specifications

There is currently insufficient confirmed information to define:

- Hover states for all buttons and links.
- Focus and Disabled states.
- Loading states.
- Field-specific validation messages.
- Product and service card interaction behavior.
- Search, sorting, and filtering behavior.
- Photo upload failure states.
- Detailed navigation behavior across all request steps.
- Responsive behavior across screen sizes.

These states should be extracted from Figma or confirmed through implementation requirements before being finalized.

---

# 12. Design Inconsistencies & Decisions Required

The following issues must be resolved before treating the design system as final. They must not be addressed through assumptions.

| # | Issue | Required Decision |
|---|---|---|
| 1 | Different color systems between website pages and request flow | Confirm whether these are intentional separate systems or different design versions |
| 2 | `#FFCC09` and `#FFCC05` | Confirm the intended usage of each yellow shade |
| 3 | Different Header heights across pages | Confirm whether the difference is intentional |
| 4 | Duplicated product names in Home Final | Correct product names or match them to the correct images |
| 5 | Login description refers to email while the field is labeled Full Name | Confirm the intended field |
| 6 | Registration screen still contains Login heading and description | Correct registration content |
| 7 | Repeated field labels in Registration | Define the correct label for each field |
| 8 | Material options are unclear in the specifications screen | Confirm the actual available options |
| 9 | Order frame is empty except for the Footer | Provide the missing page content or confirm that the frame is incomplete |
| 10 | Interaction states are not fully documented | Review Hover / Focus / Disabled / Loading / Error states |

---

# 13. Implementation Guidelines

This section defines how to use the document during implementation. It does not require rebuilding the project or changing its architecture.

1. Use only documented design tokens.
2. Keep Website UI and Custom Request Flow separate until their color differences are confirmed.
3. Reuse shared components instead of creating inconsistent duplicates.
4. Preserve the original Figma image assets.
5. Do not convert illustrative placeholder content into fixed default data.
6. Do not introduce undocumented interaction states without a design decision.
7. Resolve the recorded inconsistencies before approving the affected screens.
8. Preserve the existing project architecture when translating the specifications into code.
9. Do not treat Figma frame dimensions as responsive design specifications.
10. Test implemented components across all screens where they are used.

---

# 14. Outstanding Documentation

The following items still require verification before this document can be considered a fully finalized reference:

- Exact secondary color values.
- Font weights and sizes not yet listed.
- Icon dimensions and icon library.
- Border and shadow specifications for each component type.
- Interaction states not visible in the inspected frames.
- Responsive breakpoints.
- Detailed specifications for some About Us sections.
- Internal measurements for some screens from screens 1–9 that are not fully recorded.
- Resolution of the inconsistencies listed in Section 12.

---

# 15. Document Status

**Current status:**

A consolidated record of the visual specifications that could be established from the inspected Figma screens.

This document does not claim that every recorded value is a finalized design token. It deliberately distinguishes between documented measurements, approximate observations, and decisions that still require verification.

**Print-it Design System — Consolidated Reference**
