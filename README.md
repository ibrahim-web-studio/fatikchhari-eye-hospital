# Fatikchhari Eye Hospital — Website (Premium Redesign, Phases 01–10)

Official website of **Fatikchhari Eye Hospital, Phaco & Diabetes Centre**
(Nazirhat Pourashava, Fatikchhari, Chattogram).

Static one-page website. No login, no signup, no dashboard, no backend,
no database. The appointment form sends a request through WhatsApp;
no visitor data is stored anywhere on the website.

## Structure

```
fatikchhari-eye-hospital/
├── index.html
├── 404.html
├── apple-touch-icon.png
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       ├── logo.png
│       ├── doctors/
│       └── gallery/
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── README.md
```

## Features

- Sticky header with logo, Bengali + English hospital name, Call and WhatsApp buttons
- Mobile hamburger menu (keyboard accessible, Esc closes)
- Hero section with hospital branding and appointment call-to-action
- About section with address and serial numbers
- Doctor profile cards (6 doctors, verified information only, no photos)
- Service cards (8 services from the original website)
- Appointment request form with validation, sent via WhatsApp
  (clearly labelled as a request, not a confirmed booking)
- Gallery section with genuine hospital photos (operation theatre, reception, chamber, examination room, ward), WebP thumbnails and a keyboard/touch lightbox
- Doctor directory with day-of-week filter, detail dialogs and appointment preselect
- Service cards with authentic photos and expandable details
- Accessible FAQ accordion (7 questions) with FAQPage structured data
- Content Security Policy (meta), referrer policy, safe DOM handling (no innerHTML)
- Location section with Google Maps directions link
- Footer with quick links, contact details and privacy note
- SEO: meta description, Open Graph, canonical URL, MedicalClinic structured
  data (verified information only), robots.txt, sitemap.xml
- Accessibility: skip link, visible focus, aria labels, reduced-motion
  support, no-JavaScript fallback (FAQ readable, form replaced by call note)
- Custom 404 page for GitHub Pages
- Bug audit 2026-12-13: form privacy (no GET leak), rel="noopener noreferrer"
  on external links, past-date validation, aria-current nav, touch targets
- Fully responsive: mobile, tablet, laptop and desktop

## Run locally

Open `index.html` in any browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages deployment

1. Create a GitHub repository named `fatikchhari-eye-hospital`.
2. Upload all files in this folder to the repository root
   (`index.html` must be at the root).
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**,
   select branch `main` and folder `/ (root)`, then **Save**.
5. After a minute the site will be live at
   `https://<username>.github.io/fatikchhari-eye-hospital/`.

If the repository name, username or domain changes, update the URLs in
`index.html` (canonical, Open Graph, structured data), `robots.txt`
and `sitemap.xml` to match.

## Updating content

- Text, doctors, services and contact numbers: edit `index.html`
- Design: edit `assets/css/style.css`
- Behaviour (menu, FAQ, form): edit `assets/js/main.js`
- Doctor photos: add to `assets/images/doctors/`, then reference them in the
  doctor cards in `index.html`
- Gallery photos: add to `assets/images/gallery/`, then add a
  `<figure class="gallery-item">` in the gallery section of `index.html`

## Missing client information (to confirm)

- Gallery has 12 genuine photos (building, operation theatre, reception,
  chamber, examination room, equipment, ward)
- Doctor photographs, if the hospital wants them shown
- Chamber schedule for Dr. Mir Md. Rayhan Uddin and Dr. Md. Omar Faruk
  (currently shown as "confirm by phone")
- Diabetes centre services (the hospital name mentions it, but no service
  details were in the original website)
- Phaco surgery details, if the hospital wants a dedicated description
- Final domain name, if a custom domain will be used instead of GitHub Pages
- Hospital opening hours, if they should be published
