---
name: Deeper Roots in Christ
description: Landing page and Bible study sign-up for a student organization at UIC.
# The values live in css/tokens.css, which is the source of truth. This file
# names each token's job; it never repeats a value, so the two can't disagree.
source: css/tokens.css
modes:
  light: ":root"
  dark: ":root[data-theme=\"dark\"]"
tokens:
  color:
    surface: [color-page, color-panel, color-surface-dark, color-field, color-field-hover]
    text: [color-ink, color-ink-muted, color-ink-fixed, color-on-dark, color-on-dark-secondary, color-on-dark-muted]
    brand: [color-brand, color-brand-hover, color-brand-soft]
    line: [color-border, color-border-subtle, color-outline-image, color-ring-on-dark, color-ring-on-light]
    state: [color-focus, color-focus-on-dark, color-error, color-disabled, color-on-disabled]
    icon-button: [color-icon-button, color-icon-button-hover, color-on-icon-button]
    mission-word: [color-word-bible, color-word-jesus, color-word-love]
  effect: [panel-shadow, program-img-blend, program-img-filter]
  font: [font-display, font-ui, font-serif, font-hand, font-pixel]
  font-weight: [font-weight-regular, font-weight-medium, font-weight-semibold]
  text: [text-xs, text-label, text-caption, text-action, text-body, text-lead, text-card, text-deck, text-deck-mobile, text-h2, text-h2-mobile, text-h1, text-h1-mobile]
  leading: [leading-tight, leading-snug, leading-normal, leading-body]
  tracking: [tracking-tight]
  radius: [radius-small, radius-image, radius-panel, radius-pill]
  motion: [duration-fast, duration-slow, ease-out]
---

# Deeper Roots in Christ design system

Two pages, `index.html` and `signup.html`, styled by `css/styles.css` and `css/signup.css`. Every value comes from a token in `css/tokens.css`. Dark mode sets `data-theme="dark"` on `<html>` and re-points the same token names, so styles never need a dark-mode override of their own.

Use a token by its job, not by its colour today. Two tokens with the same value (`--color-ink` and `--color-ink-fixed`, `--color-ink-muted` and `--color-disabled`) are separate because they change separately: in dark mode, or the next time the brand moves.

Lines marked *(draft)* are proposals still waiting for approval.

## Colour

### Surfaces
- **color-page**: The page background of both pages. Use: `body`, and full-width sections that sit on the page (`.poster`).
- **color-panel**: A raised card on the page. White in light mode, one step above ink in dark. Use: `.form-panel`, the back link, a focused input.
- **color-surface-dark**: Areas that stay dark in both themes. Use: the verse banner and `.section--dark` (the footer).
- **color-field**, **color-field-hover**: The resting and hovered fill of anything you type in or pick. Use: inputs, `.option-row`.

### Text
- **color-ink**: Body text and headings. Flips to white in dark mode.
- **color-ink-muted**: Secondary text: help, field labels, roles, step counters, small print in option rows.
  - Avoid *(draft)*: Disabled controls. They use `color-disabled` even though it's the same colour today.
- **color-ink-fixed**: Text that stays dark in both themes because the area behind it stays light. Use: the Connect pill and theme toggle when the nav sits over a light section.
- **color-on-dark**: Text and icons on a dark or brand background: image captions, the primary button, the footer, the floating Connect pill.
- **color-on-dark-secondary**: The standfirst under the hero title.
- **color-on-dark-muted**: Quiet links in the footer.

### Brand
- **color-brand**: The ember orange. Use: the primary button, checked boxes and radios, the current step number, the required-field mark.
- **color-brand-hover**: The darker ember. Use: hover on brand fills, the form status line, completed step numbers.
  - Avoid *(draft)*: Focus rings. `.site-nav.is-over-light :focus-visible` uses it today; use `color-focus`, which also changes correctly in dark mode.
- **color-brand-soft**: A wash of ember behind content. Use: the "Getting started" box, a selected option row, the officer photo placeholder.

### Lines
- **color-border**: The visible edge of a control. Use: checkbox and radio outlines.
- **color-border-subtle**: A quiet edge around a card. Use: the Turnstile card.
- **color-outline-image**: The 1px edge inside every photo, so light photos don't melt into the page.
- **color-ring-on-dark**, **color-ring-on-light**: The thin ring around pill buttons in the nav and the floating Connect pill. Pick by what's behind the pill, not by the theme.

### States
- **color-focus**: The keyboard focus ring everywhere on the page.
- **color-focus-on-dark**: The focus ring inside areas that stay dark (nav over the hero, verse banner, floating pill).
- **color-error**: Field error messages.
- **color-disabled**, **color-on-disabled**: Fill and label of a disabled submit button.

### Round icon buttons
- **color-icon-button**, **color-icon-button-hover**, **color-on-icon-button**: The gallery arrows: a dark disc in light mode, a white disc in dark mode.
  - Avoid *(draft)*: Controls over photos or video that must stay dark in both themes. These invert in dark mode; the floating Connect pill keeps its own values for that reason.

### Mission words
- **color-word-bible**, **color-word-jesus**, **color-word-love**: The three guest words in the mission statement, each in its guest font. Darkened in light mode and lifted in dark mode to stay readable.
  - Avoid *(draft)*: Anywhere outside the mission statement. They're decoration for those three words, not a palette.

## Type

Allo is the one family for headings and UI (`font-display`, `font-ui`). The three guest faces (`font-serif`, `font-hand`, `font-pixel`) only set the mission words.

| Token | Job |
|---|---|
| text-xs | Fine print: privacy note, video time, a floated field label |
| text-label | Control labels: option rows, steps, field labels |
| text-caption | Secondary UI: help, errors, status, captions, nav pill |
| text-action | Buttons and links that act, section titles in the form |
| text-body | Reading text and inputs |
| text-lead | Larger reading text: hero standfirst, quotes, officer names |
| text-card | Card, panel and form titles |
| text-deck | The mission statement |
| text-h2, text-h1 | Section headings and the hero title. They scale between their `-mobile` size and the desktop size. |
| text-deck-mobile, text-h2-mobile, text-h1-mobile | The small end of each scaling size. Used inside the scale, and by `.h2--light`, which stays at the small size. |

- **font-weight-regular**: Headings and titles. Allo's display cut carries them without extra weight.
- **font-weight-medium**: Buttons, links and captions.
- **font-weight-semibold**: Form structure: legends, step labels, status, option rows.
- **leading-tight** headings, **leading-snug** labels and help, **leading-normal** buttons and short copy, **leading-body** reading text.
- **tracking-tight**: Large display text: hero title, program titles, officer names.

## Shape
- **radius-small**: Small controls and the skip link.
- **radius-image**: Every photo and photo card.
- **radius-panel**: Form panels and the back link.
- **radius-pill**: Buttons and round icon buttons.

## Effects
- **panel-shadow**: The lift under a `color-panel` card. Heavier in dark mode so the card still separates.
- **program-img-blend**, **program-img-filter**: How the program photos sit under their white titles: multiplied in light mode, dimmed in dark.

## Motion
- **duration-fast**: Hover, press and colour changes.
- **duration-slow**: Larger moves: the floating pill and the theme toggle icons.
- **ease-out**: Things arriving, like the theme toggle icon swap. Plain `ease` is fine for colour changes.
