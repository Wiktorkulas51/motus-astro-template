# Component catalog

## Shared UI

- `src/components/ui/atoms/` contains buttons, headings, text, labels, inputs, icons and logos.
- `src/components/ui/layout/` contains containers, sections, grids, stacks and reveal helpers.
- `src/components/ui/molecules/` contains navigation, footer, section headers and reusable content groups.

### Page building blocks

- `MotusHeader`: sticky desktop bar with a sliding hover background, services dropdown and a permanent "Book a visit" button; on phones a menu panel and a bottom tab bar.
- `MotusHead`: section header with the title at the content edge and the serif accent and lead stepped in by `--m-indent`.
- `PageHero` variants: `banner` (classic subpage header with a background photo, breadcrumbs, title and lead), `media` (text box next to a photo), `shader` and `compact` (light card for text and legal pages).
- `ServiceSidebar`: service list with the current page highlighted and a phone card. Wrap the main column and the sidebar in `.service-layout`.
- `ContactForm`: fields, labels and messages come from `src/data/<locale>/global/form-messages.json`. The service dropdown uses the Starwind `Select`. No consent checkbox; the privacy note sits above the button. An empty `endpoint` shows `demoMessage` without sending.

## Header and footer

`src/layouts/Layout.astro` renders `MotusHeader.astro` and `MotusFooter.astro`. Copy and links live in `src/data/<locale>/navigation/header.json` and `footer.json`.

## Starwind UI

All source owned Starwind components are in `src/components/starwind/`. The repository includes the complete installed Astro component set. Prefer these components for dialogs, menus, forms, tabs, selects, accordions, tooltips and other interactive patterns.

Do not add another visual component library to the project without a documented architectural decision.
