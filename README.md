# Dr. M. Bagavathi Vinuthi

React + Vite site (CSS modules), structured like the WoodNest project.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Pages

/ (home), /about, /services and /services/:slug, /conditions and /conditions/:slug, /articles and /articles/:slug, /contact. Detail page copy is in `src/data/details.js`.

Theme: deep navy and blue with cyan glow and an amber accent (from the kidney imagery). Colours are tokens in `src/global.css`.

## Structure

- `src/data/site.js` holds all copy. Edit text here, not in components.
- `src/components/` shared pieces: `Navbar`, `Button`, `Art`, `DoctorPortrait`, `Reveal`, `SectionLabel`.
- `src/Pages/Home/Components/<Section>/` one folder per section, each with its own `.module.css`.
- `src/lib/` smooth scroll, scroll helper, form submit.

## SEO

The build saves every page as static HTML with its own title, description, canonical URL and share image, and writes sitemap.xml and robots.txt. The live address is set in `scripts/prerender.mjs`; the `SITE_URL` variable overrides it.

## Before launch

1. Doctor photo: save it as `source-images/dr-vinuthi.jpg` and run `npm run portraits`.
2. Appointment emails use Resend (`api/appointment.js`, runs on Vercel). In the host settings add `RESEND_API_KEY`, `APPOINTMENT_TO` (receiving inbox) and `APPOINTMENT_FROM` (an address on a domain verified in Resend), then redeploy. Use `vercel dev` to test locally.
3. Confirm with the doctor: registered qualifications, hospital name ("MG Hospital" or "MG Hospitals"), consultation hours, phone number, which procedures are offered (RIRS, laser lithotripsy, ureteroscopy), and review the FAQ answers.
4. Add genuine patient testimonials only with consent. The "Care Journey" section stands in until then.


