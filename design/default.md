---
name: Motus
colors:
  # Base Palette (neutral grey, no brand direction)
  surface: "#ffffff"
  surface-dim: "#dfe6f8"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#d6dff6"
  surface-container: "#c3d0f1"
  surface-container-high: "#a9bce8"
  surface-container-highest: "#6d7fb0"
  on-surface: "#2b1810"
  on-surface-variant: "#5e463a"
  outline: "#8c7a72"
  outline-variant: "#c9d3ec"
  surface-tint: "#c8321a"

  # Semantic Tokens (Motus: czerwień znacznika na szczeblu, orzech jako atrament, buk z drabinek)
  primary: "#c8321a"
  accent: "#c8321a"
  on-primary: "#ffffff"
  primary-container: "#fbd9cf"
  on-primary-container: "#6d1808"
  secondary: "#2b1810"
  on-secondary: "#ffffff"
  secondary-container: "#f2d2a4"
  on-secondary-container: "#2b1810"
  tertiary: "#f2d2a4"
  on-tertiary: "#2b1810"
  tertiary-container: "#fae9cf"
  on-tertiary-container: "#2b1810"
  error: "#ef4444"
  on-error: "#ffffff"
  error-container: "#fee2e2"
  on-error-container: "#7f1d1d"
  success: "#15803d"
  on-success: "#ffffff"
  success-container: "#dcfce7"
  on-success-container: "#14532d"
  warning: "#b45309"
  on-warning: "#ffffff"
  warning-container: "#fef3c7"
  on-warning-container: "#78350f"
  info: "#2563eb"
  on-info: "#ffffff"
  info-container: "#dbeafe"
  on-info-container: "#1e3a8a"
  background: "#e6ecfb"
  on-background: "#2b1810"
  
  # Brand Compatibility Tokens (neutral placeholders, replace per template)
  brand-primary: "#c8321a"
  brand-accent: "#c8321a"
  brand-dark: "#2b1810"
  brand-light: "#e6ecfb"
  brand-cream: "#ffffff"
  wall: "#9eb0e0"
  tape: "#e8543a"
  floor: "#c08451"
  beech: "#e9b97c"
  beech-pale: "#f2d2a4"

typography:
  display:
    fontFamily: 'Gabarito Variable, sans-serif'
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: 'Gabarito Variable, sans-serif'
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.2
  title:
    fontFamily: 'Atkinson Hyperlegible Next Variable, sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: 'Atkinson Hyperlegible Next Variable, sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: 'Atkinson Hyperlegible Next Variable, sans-serif'
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 1

rounded:
  sm: 0.375rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.75rem
  full: 9999px

spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1.25rem, 0.5rem + 4.5vw, 6rem)"
  frame-px: "clamp(0.5rem, 0.25rem + 0.8vw, 1rem)"
  container-max: "110rem"
  frame-max: "90rem"
  section-py: "5rem"

elevation:
  soft: "0 1px 2px rgb(43 24 16 / 0.05), 0 10px 28px -16px rgb(43 24 16 / 0.24)"
  strong: "0 2px 4px rgb(43 24 16 / 0.06), 0 28px 56px -24px rgb(43 24 16 / 0.32)"

ui:
  text-on-light: "#2b1810"
  text-on-light-subtle: "rgba(43, 24, 16, 0.82)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.025em"
  button-radius: "0.625rem"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: 'Atkinson Hyperlegible Next Variable, sans-serif'
  heading: 'Gabarito Variable, sans-serif'
  serif: 'Gabarito Variable, sans-serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Motus Design System

Modern, clean, and professional design system.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional.
