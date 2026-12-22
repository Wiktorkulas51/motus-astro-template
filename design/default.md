---
name: Motus
colors:
  # Base Palette (neutral grey, no brand direction)
  surface: "#ffffff"
  surface-dim: "#e9ede9"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#e6eeea"
  surface-container: "#d7e4df"
  surface-container-high: "#b9cdc7"
  surface-container-highest: "#7f9995"
  on-surface: "#11292a"
  on-surface-variant: "#4a5f5f"
  outline: "#8aa09c"
  outline-variant: "#dbe3df"
  surface-tint: "#164e50"

  # Semantic Tokens (Motus: głęboki teal, koral tylko jako drobny akcent)
  primary: "#164e50"
  accent: "#c96f63"
  on-primary: "#ffffff"
  primary-container: "#d5e6e1"
  on-primary-container: "#0e3132"
  secondary: "#0e3132"
  on-secondary: "#ffffff"
  secondary-container: "#e6eeea"
  on-secondary-container: "#0e3132"
  tertiary: "#f3ddd7"
  on-tertiary: "#5a2a23"
  tertiary-container: "#faeeea"
  on-tertiary-container: "#5a2a23"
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
  background: "#f4f5f0"
  on-background: "#11292a"
  
  # Brand Compatibility Tokens (neutral placeholders, replace per template)
  brand-primary: "#164e50"
  brand-accent: "#c96f63"
  brand-dark: "#0e3132"
  brand-light: "#f4f5f0"
  brand-cream: "#ffffff"

typography:
  display:
    fontFamily: 'Rethink Sans Variable, sans-serif'
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: 'Rethink Sans Variable, sans-serif'
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.2
  title:
    fontFamily: 'Rethink Sans Variable, sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: 'Rethink Sans Variable, sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: 'Rethink Sans Variable, sans-serif'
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
  soft: "0 1px 2px rgb(14 49 50 / 0.05), 0 10px 28px -16px rgb(14 49 50 / 0.24)"
  strong: "0 2px 4px rgb(14 49 50 / 0.06), 0 28px 56px -24px rgb(14 49 50 / 0.32)"

ui:
  text-on-light: "#11292a"
  text-on-light-subtle: "rgba(17, 41, 42, 0.74)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.025em"
  button-radius: "9999px"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: 'Rethink Sans Variable, sans-serif'
  heading: 'Rethink Sans Variable, sans-serif'
  serif: 'Literata Variable, Georgia, serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Motus Design System

Modern, clean, and professional design system.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional ("nei nawidze czegos takiego").
