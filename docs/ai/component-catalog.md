# Component catalog

## Shared UI

- `src/components/ui/atoms/` contains buttons, headings, text, labels, inputs, icons and logos.
- `src/components/ui/layout/` contains containers, sections, grids, stacks and reveal helpers.
- `src/components/ui/molecules/` contains navigation, footer, section headers and reusable content groups.

### Page building blocks

- `MotusHeader`: sticky bar on the wall texture with a services dropdown, language link, phone and a permanent booking button; on phones a full-screen menu panel.
- `MotusPageHeader`: subpage title and lead on the wall, with an optional full-width photo for service pages.
- `ReachHero`, `VisitTimeline`, `PriceRungs`, `TeamPortraits`, `StoriesPreview`, `VisitBooking`: homepage sections. The hero geometry (rungs, frames, start and goal of each movement) is in `src/scripts/reach-model.ts`; update it when you replace the photographs.
- `MotusFaq`, `MotusRows`, `OpeningRungs`: questions between rungs, open answers on subpages and opening hours from `company.json`.
- `PageHero` variants: `banner` (classic subpage header with a background photo, breadcrumbs, title and lead), `media` (text box next to a photo), `shader` and `compact` (light card for text and legal pages).
- `ServiceSidebar`: service list with the current page highlighted and a phone card. Wrap the main column and the sidebar in `.service-layout`.
- `ContactForm`: fields, labels and messages come from `src/data/<locale>/global/form-messages.json`. The service dropdown uses the Starwind `Select`. No consent checkbox; the privacy note sits above the button. An empty `endpoint` shows `demoMessage` without sending.

## Header and footer

`src/layouts/Layout.astro` renders `MotusHeader.astro` and `MotusFooter.astro`. Copy and links live in `src/data/<locale>/navigation/header.json` and `footer.json`.

## Starwind UI

All source owned Starwind components are in `src/components/starwind/`. The repository includes the complete installed Astro component set. Prefer these components for dialogs, menus, forms, tabs, selects, accordions, tooltips and other interactive patterns.

Do not add another visual component library to the project without a documented architectural decision.
