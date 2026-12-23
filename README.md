# Oakwell Clinic — portfolio demonstration

A single-page website for **Oakwell Clinic**, a fictional multi-speciality clinic. It was
built as a portfolio piece to show clinic owners what a calm, professional practice website
can look like.

> Oakwell Clinic, its doctors, address, phone number and email are fictional. The site is
> marked `noindex` and blocked in `robots.txt` so it is never mistaken for a real practice.

## Tech stack

- React 19 and Vite
- Plain CSS with centralised design tokens (no CSS framework)
- Lucide React for a small set of interface icons
- Manrope and Lora, self-hosted through Fontsource (no third-party font requests)

## Getting started

Requires Node.js 20.19 or later.

```bash
npm install
npm run dev       # start a local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

`dist/` is a static site and can be deployed to any static host, such as Netlify, Vercel,
Cloudflare Pages or GitHub Pages.

## Project structure

```
index.html              Page metadata, Open Graph tags, noindex
public/                 favicon.svg, robots.txt
src/
  main.jsx              Entry point: fonts, styles, React root
  App.jsx               Page composition and shared booking state
  data/
    site.js             All clinic content: hours, services, doctors, steps, FAQs
    photos.js           Photo IDs, alt text and responsive image URL helpers
  hooks/
    useReveal.js        Restrained scroll reveal (skipped for reduced motion)
  components/           One component per section, plus Button, Photo, Logo,
                        SectionIntro and LocationMap
  styles/
    tokens.css          Colours, type scale, spacing and motion tokens
    base.css            Reset, typography, focus styles, utilities
    layout.css          Container, section rhythm, section intros, reveal
    components.css      Buttons, links, notes, photos, header and navigation
    sections.css        Section layouts in page order
```

To adapt the site for a real clinic, edit `src/data/site.js` and `src/data/photos.js`, and
remove the demonstration notices and the `noindex` rules.

## Design system

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F8F7F4` | Page background |
| Charcoal | `#252925` | Text |
| Sage | `#526B5B` | Buttons, links, accents |
| Line | `#DDDCD6` | Borders and dividers |

Other values in `tokens.css` are tints of these four colours. Headings use Lora; interface
and body text use Manrope. Type sizes scale fluidly with `clamp()`. Layouts use a 12-column
grid from 960px and adapt to dedicated tablet and phone layouts below that.

## Features

- Sticky header with an accessible mobile menu (Escape to close, focus management)
- Service and doctor links preselect the department in the booking form
- Appointment form with field validation, accessible error messages, opening-hours-aware
  time slots and a screen reader announcement on submit
- Accessible FAQ accordion (`aria-expanded`, `aria-controls`, labelled regions)
- Illustrated location map instead of a live map, so the fictional address is not tied to a
  real place

**The booking form is a demonstration.** It does not create an appointment and never sends
or stores what is entered; the details are cleared from the page after submission.

## Accessibility and performance

- Semantic landmarks, one `h1` and an ordered heading hierarchy
- Skip link, visible focus states and keyboard support throughout
- Text and control colours meet WCAG AA contrast
- Touch targets of at least 44px for navigation and controls
- `prefers-reduced-motion` disables scroll reveals and transitions that move content
- Responsive `srcset` images from the Unsplash CDN; images below the fold load lazily
- Tested at 320px, 375px, 768px, 1024px and 1440px with no horizontal overflow

## Image credits

Photography from [Unsplash](https://unsplash.com), used under the
[Unsplash License](https://unsplash.com/license). The people shown are not Oakwell Clinic
staff, and the doctor profiles are labelled as demonstration content on the page. Photo IDs
are listed in `src/data/photos.js` and `src/data/site.js`.
