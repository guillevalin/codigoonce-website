---
name: Código Once
description: The Andes at dusk on the English and Spanish pages of Código Once.
colors:
  ink: "#102331"
  body: "#455666"
  night: "#05192c"
  accent: "#ff982e"
  copper: "#b04d00"
  line: "#d5dce1"
  snow: "#ffffff"
  work: "#f0f4f6"
  button-ink: "#091e30"
  accent-hover: "#ffb357"
typography:
  display:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: "clamp(4rem, 6.25vw, 6rem)"
    fontWeight: 630
    lineHeight: 1.055
    letterSpacing: "-.04em"
  display-es:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: "clamp(3.5rem, 5.55vw, 5.4rem)"
    fontWeight: 630
    lineHeight: 1.055
    letterSpacing: "-.04em"
  headline:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-.04em"
  title:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: "clamp(1.3rem, 1.72vw, 1.65rem)"
    fontWeight: 700
    lineHeight: 1.29
    letterSpacing: "-.025em"
  body:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: "clamp(1rem, 1.19vw, 1.14rem)"
    fontWeight: 400
    lineHeight: 1.7
  button:
    fontFamily: "'Manrope Variable', sans-serif"
    fontWeight: 750
    lineHeight: 1.3
rounded:
  button: "8px"
  portrait: "12px"
spacing:
  gutter: "clamp(1.4rem, 7.3vw, 9rem)"
  section: "clamp(4.5rem, 7.8vw, 8rem)"
  section-mobile: "3.75rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.button-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: ".85rem 1.45rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "#05192c2b"
    textColor: "{colors.snow}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: ".85rem 1.45rem"
  button-contact:
    textColor: "{colors.snow}"
    rounded: "{rounded.button}"
    padding: ".6rem 1.1rem"
  language:
    textColor: "{colors.snow}"
    padding: ".75rem 0"
  project-summary:
    backgroundColor: "{colors.work}"
    textColor: "{colors.ink}"
    padding: "1.7rem 0"
  project-link:
    textColor: "{colors.ink}"
    padding: ".4rem 0"
  chat-launcher:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    size: "56px"
---

# Design System: Código Once

## Overview

**Creative North Star: "The Andes at dusk"**

The orange slash in the logo matches the light on the summit of the Andes. Use this orange for the main button.

Keep the white heading over the dark sky. Below the image, use white space and thin lines to separate the projects and steps.

**Key Characteristics:**

- A bright summit to the right of the heading on wide screens.
- A row of project logos on white.
- Two-digit step numbers and line icons with copper details.

## Colors

### Primary

Use orange (`accent`) for the slash, the final period in the main heading, the location pin and the main actions. Use copper for step numbers, icon details and link hover states on light backgrounds.

**The Contrast Rule.** Use dark text on orange buttons. Use white headings on dark blue backgrounds.

### Neutral

Use `ink` for headings and `body` for paragraphs on white. Use the light blue-gray `work` background for the project list. Use `night` for the contact section, footer and open menu.

## Typography

Use Manrope Variable for all page text. Use the sans-serif fallback while the font loads.

- **Display.** Keep the main heading on two lines. Use the smaller type size for the longer Spanish heading.
- **Headline and title.** Use the headline for sections. Use the title for services, project names and steps.
- **Body.** Set a maximum width of `60ch` for section paragraphs. Limit the introduction to `28em` on wide screens.

## Layout

Center the content in a column no wider than `81rem`. Use three columns for services. Start the project descriptions and process steps at 41% of the content width.

| Maximum width | Change |
| --- | --- |
| 1040px | Set side margins to `5vw`. Reduce the width of the header logo to 156px. |
| 900px | Use the menu button. Put the work and process headings above their text. |
| 700px | Show `andes-small.webp` below the buttons. Wrap the project logos. Stack the services and the founder section. |
| 380px | Reduce the space between the main buttons. |
| 350px | Hide the icons in the main buttons. Keep both labels. |

## Elevation & Depth

Keep the sections flat. Use a dark gradient behind the heading and location label. Use a shadow (`0 5px 18px #091e3029`) on the floating chat button.

## Shapes

Use rounded corners on buttons and the square portrait. Keep section edges straight. Use 1px lines between project rows and between steps.

## Components

### Logo

Use **Código Once** in text and in the logo description. Use **Código Once SpA** in the copyright notice. Keep the brackets, orange slash and lettering together. Preserve the SVG proportions.

| File in `public/` | Use |
| --- | --- |
| `brand/logo.svg` | Dark horizontal logo on a light background. |
| `brand/logo-reverse.svg` | White horizontal logo in the header and footer. |
| `brand/stacked.svg` | Square badge with the name below the symbol. |
| `favicon.svg` | Symbol alone for the browser tab. |

### Navigation and actions

Keep EN and ES visible when the menu opens or closes. Use bold text for the current language. Use a solid button for chat in the header and for email in the contact section. Use an outline for the work and contact buttons. At 700px or less, move the contact link into the menu. When the pointer moves over a solid button, the button becomes lighter. An outline button becomes white.

### Project list

Each project logo opens the related `details` element. The AgentLayer row starts open. Rotate the plus sign 45 degrees and change it to copper when a row opens.

### Chat

Use one AgentLayer panel for all chat links. Keep the email link available if chat fails. The round chat button measures 56px across on wide screens and 48px at 700px or less.

## Do's and Don'ts

### Do:

- **Do** check the heading and buttons in both languages.
- **Do** keep the keyboard focus outline visible around links and buttons.

### Don't:

- **Don't** stretch the logo or change the color of the slash.
- **Don't** use smooth scrolling or transitions when the visitor selects reduced motion.
