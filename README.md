# Rainbow Paws Grooming

The website for Rainbow Paws Grooming, a private, one-on-one dog grooming studio in Brooklyn, NY. Visitors can meet the groomer, compare services and prices, see past grooms, read reviews, and request an appointment.

## Getting started

```bash
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local site at `http://localhost:3000` |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |
| `npm run typecheck` | Check types |
| `npm run images` | Rebuild the homepage gallery composites |

Stop the dev server before running a build. They share the `.next` folder.

Set `NEXT_PUBLIC_SITE_URL` to the permanent domain (the studio owns `rainbowpawsgrooming.com`) when the site moves. Share previews and structured data use it.

## Tech stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- CSS files per route and component, with design tokens in `globals.css`
- Tailwind CSS, limited to the base reset and layout utilities in the root layout
- Sharp, for homepage gallery composites and the share image

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Introduction and previews of the other pages |
| `/about` | Wynter, Sundae, service areas, and videos |
| `/services` | Services, prices, add-ons, and Color Studio |
| `/gallery` | Grooms by category |
| `/contact` | Square booking, studio details, and FAQs |

## Project structure

```text
src/
  app/                  Routes, root layout, global styles, and share images
  lib/
    components/
      carousel/         Controls shared by the review and gallery carousels
      chrome/           Navbar, footer, and scroll reveal
      home/             Homepage-only sections
      sections/         Sections used on more than one page
      visuals/          Icons, photo frames, collages, and brand details
    data/               Business details and page content
    hooks/              Shared React hooks
public/
  gallery/              Grooming photos (processed/ holds the composites)
  logo/                 Logo files
  others/               Additional dog photos
  patterns/             Section wave
  social/               Video stills
  wynter/               Photos of Wynter and Sundae
scripts/                Image preparation
```
## Business Information

| Detail | Information |
| --- | --- |
| Business | Rainbow Paws Grooming |
| Website | [rainbowpawsgrooming.com](https://rainbowpawsgrooming.com/) |
| Studio | 660 Hegeman Ave, Brooklyn, NY 11207 |
| Appointment note | Private studio, by appointment |
| Phone | [(646) 963-1094](tel:+16469631094) |
| Hours | 11:00 AM to 7:00 PM |
| Instagram | [@rainbowpawsgrooming](https://www.instagram.com/rainbowpawsgrooming/) |
| TikTok | [@Groomerwynter](https://www.tiktok.com/@Groomerwynter) |
