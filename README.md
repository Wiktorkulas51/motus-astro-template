# Motus, free Astro template

**Industry:** Physiotherapy

Motus is a website template for physiotherapy practices, with a first visit told step by step beside a sticky photo, a price list with visit lengths, the team with their areas of work and short patient stories. A movement line running down the margin, deep teal with a coral accent and the Literata serif give the website a calm, caring character.

[![Motus homepage](docs/screenshot.webp)](https://webscale.pl/preview/motus/)

- **Live preview:** https://webscale.pl/preview/motus/
- **Template page:** https://webscale.pl/en/astro-templates/motus/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero with a first visit card: price, three stages and booking
- Movement line in the margin that follows the page
- First visit step by step beside a sticky photo
- Team portraits with areas of work and qualifications
- Price list with visit length and thumbnails
- Patient stories with photos
- Client reviews, to be replaced with genuine testimonials
- FAQ and booking form
- App-style bottom bar on mobile
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.
- The Booksy link opens the general directory. Replace it with the clinic booking page or remove it.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Motus is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
