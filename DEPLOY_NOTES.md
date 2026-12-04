# Pioneer website (pioneeruae.com): online booking update, deploy notes

Prepared 4 December 2026. These notes cover everything in one file:
what changed, what to decide first, how to clone, configure, build, check,
upload, roll back and update the site later.

> **This repository is public.** Never commit `.env*` files, passwords, keys
> or server logins. The `.gitignore` already excludes `.env*`, `out/` and `.next/`.

| | |
|---|---|
| Repository | https://github.com/osamahkenawy/pioneer-theme-02 (public), branch `main` |
| What it is | Next.js 15.5 site, exported as plain files (the `out/` folder) |
| Live site | https://pioneeruae.com and https://www.pioneeruae.com: nginx 1.24 on Ubuntu, server `68.178.171.205`. It serves plain files, last uploaded 3 Sep 2026 |
| Bookings go to | `https://workshop.pioneeruae.com/api/public/enquiries`, the Pioneer workshop system |
| Node.js | Only needed on the machine that builds: Node 20 or 22 LTS. Tested with 22.18.0 |
| Status on 4 Dec 2026 | Built and tested locally. **Nothing committed, pushed or uploaded yet** |
| Screenshots and explanation | `Pioneer Website - New Features Guide.pdf` (in the project folder, not in this repo) |

---

## Contents

1. [What changed](#1-what-changed)
2. [Decide before going live](#2-decide-before-going-live)
3. [Commit and push (developer machine)](#3-commit-and-push-developer-machine)
4. [Clone and run locally](#4-clone-and-run-locally)
5. [Settings](#5-settings)
6. [Build](#6-build)
7. [Upload to the web server](#7-upload-to-the-web-server)
8. [nginx and the SSL certificate](#8-nginx-and-the-ssl-certificate)
9. [Check after deploying](#9-check-after-deploying)
10. [Roll back](#10-roll-back)
11. [Update the site later](#11-update-the-site-later)
12. [Security notes](#12-security-notes)
13. [Appendix: files changed](#13-appendix-files-changed)

---

## 1. What changed

The site keeps the theme's look and uses the photos from the current pioneeruae.com.
On top of that, it now has the customer features of a modern car-service site.
The same features are found on pitstop360.com; the text was written fresh for Pioneer.

### For customers

| Feature | Where |
|---|---|
| Online service menu: 16 categories with packages (what is included, interval, duration, price) | `/services`, `/services/<category>` |
| Car picker: make, model, year and fuel type, remembered on every page | Opens when a service is added, or from "Select your car" |
| Cart: several services in one visit | Cart icon in the header |
| Booking: branch or pick-up and drop-off, day and time (next 21 days, Monday to Saturday), contact details, parts accepted (genuine, after-market or used), note, consent | `/booking` |
| Confirmation with the reference number from the workshop system, and a link to the customer portal | After "Book now" |
| Service Contract, Extended Warranty and Fleet Management pages, each with a request form | `/service-contracts`, `/extended-warranty`, `/fleet-management` |
| Offers, each with its own page and "Book this offer" | `/offers`, `/offers/<id>` |
| Four branches with a map, directions, hours and "Book at this branch" | `/locations` |
| Contact form that goes into the workshop system | `/contact` |
| Car-care articles that link to the matching service | `/blog` and the home page |
| Terms, Privacy and Cookie policy pages (drafts) | `/terms`, `/privacy`, `/cookie-policy` |
| Floating call button on every page. A WhatsApp button appears once the number is set | Bottom right |
| Header: cart with count, "Book a Service", full-screen menu. Services and Plans dropdowns | Every page |
| Home page: booking bar, how it works, categories, offers, plans, makes, the Pioneer 360, articles, FAQ | `/` |
| Phone layout fixed: header buttons visible, booking page fits the screen | All pages |

### How a booking reaches the workshop

1. The customer chooses services and a car, then books a branch, day and time.
2. The browser sends `POST https://workshop.pioneeruae.com/api/public/enquiries`.
   It carries the name, mobile (+971…), e-mail, services, preferred date and
   time, branch or pick-up address and emirate, car (make, model, year, plate),
   parts accepted, note, a `reference`, and `source` set to "Website booking".
3. The workshop system creates an **enquiry and a work order**, and the service
   advisors see it. The customer gets the enquiry number on screen.
4. The plan forms send `source` "Website - contract request", "Website - warranty
   request" or "Website - fleet enquiry". The contact form sends "Website - contact form".

Built-in protection, on both sides:
- the form will not send until the required fields are filled;
- the browser-made `reference` stops double bookings from a double click or a retry;
- a hidden "website" field traps robots;
- the workshop allows at most **10 requests per hour from one IP address** (it answers 429 after that);
- the workshop only accepts requests from the listed website addresses (`PUBLIC_WEB_ORIGINS`).

### Technical changes

- **Security upgrade.** Next.js went from 15.0.3 to **15.5.29**, and React and
  React DOM from 19.0.0-rc to **19.2.9**. The old Next.js has a critical
  remote-code-execution flaw (GHSA-9qr9-h5gf-34mp) and about 40 other
  advisories. PostCSS, nanoid and source-map-js are pinned to fixed versions
  through `overrides` in `package.json`. `npm audit --omit=dev` reports **0 vulnerabilities**.
- **Static export.** `next.config.mjs` now has `output: 'export'` and
  `images: { unoptimized: true }`. `npm run build` writes the whole site to
  `out/`, the same kind of plain files nginx serves today. No Node server runs on the web server.
- New `scripts/serve-out.mjs` serves `out/` locally the way nginx should, so a
  build can be checked before uploading.
- All content (services, plans, offers, branches, hours, articles, legal text)
  lives in data files under `src/app/Data/`. See [section 11](#11-update-the-site-later).

### What was tested (4 Dec 2026)

- **Real submissions to a local copy of the workshop system.** Two test bookings
  and one contact message each created an enquiry and a work order with the right
  branch, date, car, services, parts and note (ENQ-20261204-9608, ENQ-20261204-7781
  and ENQ-20261204-7043). These exist only in the local copy, not on the live server.
- **All 17 pages render** on the upgraded version, and the car picker, cart and
  booking-form checks work. This was tested on both the dev server and the static
  export served like nginx. Unknown addresses give a 404.
- **Phone screens** at 375 and 390 pixels wide: nothing runs off the side.
- **Production build:** it uses `https://workshop.pioneeruae.com/api` and contains no local backend address.
- **These notes:** sections 4 and 6 were followed on a clean copy (no `.env` files):
  `npm ci --ignore-scripts`, `npm run build`, the build checks and `npm audit` all passed.
- **Live workshop server:** it already accepts requests from `https://pioneeruae.com`
  and `https://www.pioneeruae.com`. This was a preflight check on 4 Dec, which creates no data.

---

## 2. Decide before going live

### 2.1 Pages on the live site that are not in this code (blocker)

The live site was built on 3 Sep 2026 from code that **is not in this repository**.
The GitHub `main` branch still has the original theme from March 2026. The live
site has two pages that this build does not have:

| Live page | What it is | What happens if this build is uploaded |
|---|---|---|
| `/complaint` "Make a Complaint" | A form with name, phone, e-mail, branch, category, job card number, plate, service date and preferred contact. It sends to `https://workshop.pioneeruae.com/api/public/complaints` | The page disappears from the menus. **That endpoint does not exist in the workshop system**, and the live server does not allow the website to call it. Complaints sent from the live site today are most likely **not arriving**. Check with Pioneer |
| `/workshop` "One Stop Shop For Your Needs" | Facilities: mechanical repairs, paint mixing, bodyshop, parking, tyres and alignment, diagnostics | The page disappears from the menus |

Choose one before uploading:
- **(a) Rebuild both pages in this code.** This is the recommended option. The
  complaint form would send to the working `/api/public/enquiries` endpoint,
  marked as a complaint, so complaints finally reach the workshop system.
- **(b)** Find the source of the 3 Sep build and merge its pages into this repository.
- **(c)** Upload without deleting old files (as in [section 7](#7-upload-to-the-web-server)),
  so `/complaint` and `/workshop` stay reachable in the old design. Then add links
  to them in the new menu. The complaint form would still not work.

The live site also has images under `/assets/img/new_assets/`. The new pages use
copies of those images in `/assets/img/pioneer/`. Keeping the old files (section 7)
means any outside links to the old images keep working.

### 2.2 Content Pioneer must confirm

| Item | Now | Where to change it |
|---|---|---|
| Prices | None set: every package shows "After inspection" | `src/app/Data/serviceMenu.js` (`price: null` → a number in AED) |
| Opening hours | The new site shows Monday to Saturday 8:00 to 18:00 and Sunday closed. **The live site shows different hours**: Mon–Wed 8:00 AM–10:00 PM, Thu–Fri 9:00 AM–7:00 PM, Saturday 7:00 AM–9:00 PM, Sunday closed. Confirm which are right | `HOURS`, `BOOKING_DAYS` and `SLOTS` in `src/app/Data/site.js` |
| WhatsApp Business number | Not set: the floating button calls 80077799 | `NEXT_PUBLIC_WHATSAPP_NUMBER` at build time ([section 5](#5-settings)) |
| Branch street addresses and map pins | Only the city is known; the map searches by name | `BRANCHES` in `src/app/Data/site.js` |
| Which of the 16 categories Pioneer offers | All 16 shown | `src/app/Data/serviceMenu.js` |
| Offers | Three draft offers | `src/app/Data/offers.js` |
| Contract plans, warranty levels, fleet packages | Draft wording | `src/app/Data/plans.js` |
| Terms, Privacy, Cookie policy | Drafts for legal review | `src/app/Data/legal.js` |
| Customer reviews on the home page | From the theme template; may not be real reviews | `src/app/Data/testimonial1.json` (or remove `<Testimonial1>` in `src/app/(defaultLayout)/page.jsx`) |
| Newsletter box in the footer | From the template; not connected to anything | `src/app/Components/Footer/Footer1.jsx` |
| Arabic version | Not done | Next phase |

### 2.3 Template pages still in the build

These theme pages are not in the menus, but they are reachable by address:
`/home2`, `/project`, `/project/project-details`, `/team`, `/team/team-details`
(stock portraits), `/blog/blog-details`, `/service`, `/service/service-details`.
`/service` and `/service/service-details` exist on the live site too, so keep
them. The others can be deleted from `src/app/(defaultLayout)/` before going
live if Pioneer prefers.

---

## 3. Commit and push (developer machine)

The work is in the local folder `pioneer-theme-02/`, not yet committed.

```bash
cd pioneer-theme-02

# 1. Safety: no workflow files may exist (the account had a malicious CI workflow, see section 12)
ls .github/workflows 2>/dev/null && echo "STOP: check these files first" || echo "no workflows: ok"

# 2. Review what will be committed: no .env files, no out/ or .next/
git status --short
git status --short | grep -E '\.env|^.. out/|^.. \.next/' && echo "STOP: remove these" || echo "ok"

# 3. Commit and push
git add -A
git commit -m "Online booking, service menu, plans, offers, locations; Next.js 15.5.29 security upgrade; static export"
git push origin main
```

To review it as a pull request first, push a branch instead
(`git switch -c online-booking`, then `git push -u origin online-booking`) and merge it on GitHub.

---

## 4. Clone and run locally

```bash
git clone https://github.com/osamahkenawy/pioneer-theme-02.git
cd pioneer-theme-02

# Safety check before installing anything
ls .github/workflows 2>/dev/null && echo "STOP: check these files first" || echo "no workflows: ok"
git log --oneline -5

# Install exactly what package-lock.json lists, without running package scripts
npm ci --ignore-scripts
```

> **Important:** without an `.env` file the site sends bookings to the **live**
> workshop system, even in `npm run dev`. For local work, create
> `.env.development.local` (it is ignored by git) and point it at a local workshop backend:
>
> ```bash
> # .env.development.local: read only by "npm run dev"
> NEXT_PUBLIC_WORKSHOP_API=http://localhost:4100/api
> NEXT_PUBLIC_CUSTOMER_PORTAL=http://localhost:5174/customer
> ```
>
> Run the workshop backend (from the `pioneer-workshop` repository) with
> `PORT=4100`, `PUBLIC_WEB_ORIGINS=http://localhost:3000` and `DISABLE_CRON_JOBS=true`.
> Use the origin and port that `npm run dev` prints. Without a local backend,
> browse freely, but do not submit the forms.

```bash
npm run dev          # http://localhost:3000
```

Dev-only quirk: with static export, an unknown service address such as
`/services/xyz` shows an error page in `npm run dev`. The built site returns a normal 404.

---

## 5. Settings

All settings are optional. They are read **when the site is built** and end up
in the public JavaScript, so they must never hold secrets.

| Variable | Default (if not set) | What it does |
|---|---|---|
| `NEXT_PUBLIC_WORKSHOP_API` | `https://workshop.pioneeruae.com/api` | Where bookings and forms are sent |
| `NEXT_PUBLIC_CUSTOMER_PORTAL` | `https://workshop.pioneeruae.com/customer` | The "Customer portal" and "Track my car" links |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | empty: no WhatsApp button | WhatsApp Business number, digits only with the country code (e.g. `9715XXXXXXXX`) |

For a production build, leave them unset or put them in `.env.production.local`.
Never use `.env.development.local` values for the live build. `next build` does
not read `.env.development.local`.

**On the workshop server**, the backend's `.env` must allow the website.
On 4 Dec it already did. Its built-in default is the same:

```
PUBLIC_WEB_ORIGINS=https://pioneeruae.com,https://www.pioneeruae.com
```

The workshop server should be on the 30 Nov 2026 update (commit `73a88bf` of
`pioneer-workshop`, branch `fix/job-card-leaks`). That is the version this site
was tested against. The public enquiry endpoint last changed on 12 Nov (`91b3c9d`).

---

## 6. Build

On the developer machine, or any machine with Node 20 or 22 and internet access
(the build downloads the Google fonts):

```bash
cd pioneer-theme-02
git pull
npm ci --ignore-scripts
NEXT_PUBLIC_WHATSAPP_NUMBER=9715XXXXXXXX npm run build    # or just: npm run build
```

The result is the `out/` folder: about 25 MB, with `index.html`, `404.html`,
`booking.html`, `services/<category>.html` and the rest.

If the build stops with `Cannot read properties of null (reading '1')` from
`next/font`, run it again. It is a one-off Google Fonts download hiccup.

Check the build before uploading:

```bash
# Must print 0: no local backend address inside the build
grep -rlE 'localhost:[0-9]+|127\.0\.0\.1' out/_next/static | wc -l

# Must print 1 or more: bookings go to the live workshop system
grep -rl "workshop.pioneeruae.com/api" out/_next/static | wc -l

# Browse it the way nginx will serve it (do not submit forms: they go to the live system)
node scripts/serve-out.mjs          # http://localhost:8080
```

---

## 7. Upload to the web server

Placeholders used below:
- `<SERVER_USER>`: the SSH login of the web server (68.178.171.205);
- `<WEB_ROOT>`: the folder nginx serves for pioneeruae.com (found in step 7.1).

**7.1 Find the web root (on the server)**

```bash
ssh <SERVER_USER>@68.178.171.205
sudo nginx -T 2>/dev/null | grep -nE "server_name|root |try_files|error_page|ssl_certificate"
```

Find the `server` block whose `server_name` lists `pioneeruae.com`. Its `root` is `<WEB_ROOT>`.

**7.2 Back up the current site (on the server)**

```bash
sudo tar -czf ~/pioneeruae-site-backup-$(date +%F-%H%M).tgz -C <WEB_ROOT> .
ls -lh ~/pioneeruae-site-backup-*.tgz
```

**7.3 Copy the new build up (from the developer machine, inside `pioneer-theme-02/`)**

```bash
rsync -avz out/ <SERVER_USER>@68.178.171.205:/tmp/pioneeruae-new/
```

(No rsync? Use `scp -r out <SERVER_USER>@68.178.171.205:/tmp/pioneeruae-new`.)

**7.4 Put it live (on the server)**

```bash
# No --delete: old files stay, so /complaint, /workshop and old image links keep working (section 2.1)
sudo rsync -a /tmp/pioneeruae-new/ <WEB_ROOT>/

# Readable by nginx
sudo find <WEB_ROOT> -type d -exec chmod 755 {} \;
sudo find <WEB_ROOT> -type f -exec chmod 644 {} \;

rm -rf /tmp/pioneeruae-new
```

New files replace old ones of the same name (`index.html`, `about.html`, …).
The old `_next/` files are harmless.

---

## 8. nginx and the SSL certificate

**8.1 The certificate expired on 1 Dec 2026.** Browsers show visitors a security
warning, so fix this first: it is independent of the new site.

```bash
sudo certbot certificates                   # shows pioneeruae.com and its expiry date
sudo certbot renew --dry-run                # test
sudo certbot renew                          # renew
sudo systemctl reload nginx
systemctl list-timers | grep -i certbot     # automatic renewal must be scheduled
```

If renewal fails, read `/var/log/letsencrypt/letsencrypt.log`. Common causes are
port 80 being closed, or nginx redirecting `/.well-known/acme-challenge/`.

Check from any machine:

```bash
echo | openssl s_client -connect pioneeruae.com:443 -servername pioneeruae.com 2>/dev/null | openssl x509 -noout -dates
```

**8.2 Return a real 404 for unknown addresses (recommended).** Today any unknown
address returns the home page with status 200. A configuration that suits the static export:

```nginx
server {
    listen 443 ssl http2;
    server_name pioneeruae.com www.pioneeruae.com;
    root <WEB_ROOT>;
    index index.html;

    # /about -> about.html, unknown -> 404 page
    location / {
        try_files $uri $uri.html $uri/ =404;
    }
    error_page 404 /404.html;

    # Built files have unique names: cache them for long
    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    location ~* \.(?:jpg|jpeg|png|webp|gif|svg|ico|woff2?)$ {
        expires 30d;
    }

    # ssl_certificate / ssl_certificate_key lines: keep the ones certbot manages
}
```

Change only the `location /`, `error_page` and cache lines in the existing block.
Keep its certificate and redirect lines. Then:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

---

## 9. Check after deploying

```bash
for p in / /services /services/periodic-services /booking /service-contracts /extended-warranty \
         /fleet-management /offers /offers/summer-ac /locations /about /contact /blog /terms /privacy; do
  printf '%-32s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' https://pioneeruae.com$p)"
done                                                     # all 200
curl -s -o /dev/null -w '%{http_code}\n' https://pioneeruae.com/no-such-page   # 404 after step 8.2

# The workshop system accepts the website (expects 204 and the allow-origin line)
curl -s -o /dev/null -D - -X OPTIONS -H 'Origin: https://pioneeruae.com' \
  -H 'Access-Control-Request-Method: POST' -H 'Access-Control-Request-Headers: content-type' \
  https://workshop.pioneeruae.com/api/public/enquiries | grep -iE "^HTTP|access-control-allow-origin"
```

In a browser, on a computer and on a phone, with a hard refresh (Ctrl/Cmd + Shift + R):
- home → a category → "Add this service" → choose a car → cart → "Continue to booking";
- the booking page shows the four branches, the next three weeks and the time slots;
- menus, Locations map, footer links and legal pages.

**One real test.** Tell the service advisors first. Make **one** booking and send
**one** contact message, with "TEST, please ignore" as the name. Then:
1. check both appear in the workshop system (Enquiries, source "Website booking" / "Website - contact form");
2. close or cancel them **in the workshop app** (do not delete rows in the database).

Remember the limit of 10 requests per hour from one IP address.

---

## 10. Roll back

On the server, using the backup from step 7.2:

```bash
mkdir -p ~/site-rollback
tar -xzf ~/pioneeruae-site-backup-<DATE>.tgz -C ~/site-rollback
sudo rsync -a --delete ~/site-rollback/ <WEB_ROOT>/
rm -rf ~/site-rollback
```

The old site is back exactly as it was. Nothing on the workshop server needs undoing.

---

## 11. Update the site later

Change a data file, build, and upload again (steps 6, then 7.2 to 7.4).

| To change | Edit |
|---|---|
| Phone, e-mail, address, WhatsApp default, hours, booking days, time slots, branches | `src/app/Data/site.js` |
| Service categories, packages, prices, FAQs | `src/app/Data/serviceMenu.js` |
| Contract plans, warranty levels, fleet packages | `src/app/Data/plans.js` |
| Offers | `src/app/Data/offers.js` |
| Articles | `src/app/Data/articles.js` |
| Home page FAQ | `src/app/Data/homeFaq.js` |
| Terms, Privacy, Cookie policy | `src/app/Data/legal.js` |
| Car makes and models in the picker | `src/app/Data/carCatalog.js` |
| Hero slides | `src/app/Data/herobanner1.json` |
| Photos | `public/assets/img/pioneer/` (same file name = no code change) |
| Styles of the new features | `src/app/Components/Booking/booking.css` |

---

## 12. Security notes

- **GitHub account.** In Nov 2026 the account had a malicious GitHub Actions
  workflow ("megalodon") that stole secrets. It was removed from this repo on
  4 Dec 2026 (commit `68917e1`). The "ci: refresh build cache" / "ci: restore"
  commits from 11 to 12 Nov only touched `.github/workflows/ci.yml`; no site code
  was changed. Before every install or push, check that `.github/workflows/` does
  not exist. On the account side, if not done yet: change the password, turn on
  2FA, revoke old tokens, SSH keys and OAuth apps, and rotate any Actions secrets.
- **Both repositories are public:** `pioneer-theme-02` and `pioneer-workshop`.
  The workshop deploy guides call `pioneer-workshop` private, so check this is
  intended. Secrets once committed there must be treated as known and rotated.
- **Dependencies.** Install with `npm ci --ignore-scripts`, so only the versions in
  `package-lock.json` are installed and no package scripts run. Re-check with
  `npm audit --omit=dev` before each release.
- **Nothing secret goes into this site.** It is plain files. Every `NEXT_PUBLIC_*`
  value is visible to visitors.
- **Test data.** The test enquiries listed in section 1 exist only in the local
  copy of the workshop database, not on the live server.

---

## 13. Appendix: files changed

**Changed (theme files)**
- `package.json`, `package-lock.json`: Next.js 15.5.29, React 19.2.9, `overrides`
- `next.config.mjs`: static export
- `src/app/layout.js`: site title, description and author; loads `booking.css`
- `src/app/(defaultLayout)/layout.jsx`: booking provider, floating buttons
- `src/app/(defaultLayout)/page.jsx`: home page with the new sections
- `about`, `blog`, `blog/blog-details`, `contact`, `project`, `project/project-details`,
  `service`, `service/service-details`, `team`, `team/team-details` (pages):
  Pioneer photos and text
- Components:
  - `Header1`, `Nav`: cart, menu, Services and Plans dropdowns
  - `Footer1`: services, plans, hours, legal links
  - `Contact`: hours and social from the data file
  - `Form1`, `Form3`: the contact form that sends to the workshop system
  - `BlogDetails`, `Counter1`, `Faq1`, `Process`, `ProjectDetails`, `ServiceDetails`,
    `Testimonial2`, `Video1`: photos
- Data: `blog.json`, `choose.json`, `herobanner1.json`, `project1.json`,
  `project2.json`, `services1.json`, `services2.json`: Pioneer content and photos

**New**
- Pages in `src/app/(defaultLayout)/`: `booking`, `services`, `services/[slug]`,
  `offers`, `offers/[id]`, `service-contracts`, `extended-warranty`,
  `fleet-management`, `locations`, `terms`, `privacy`, `cookie-policy`
- `src/app/Components/Booking/`: 30 files
  - state and flow: `BookingContext`, `CarPicker`, `CarBar`, `CartDrawer`, `Checkout`, `PackageCard`, `ServiceMenu`;
  - forms: `LeadForm`, `ContactForm`;
  - home and page sections: `QuickBook`, `HowItWorks`, `ServiceCategoryGrid`, `OffersGrid`, `CareStages`, `BrandsStrip`, `Circle360`, `FeaturedArticles`, `HomeFaq`, `IconGrid`, `Steps`, `ProgramIntro`, `Locations`, `LegalPage`;
  - header and menus: `HeaderBookingActions`, `MenuDrawer`, `FloatingContact`, `OfferAction`;
  - helpers: `api.js`, `cartTotals.js`, `booking.css`
- `src/app/Data/`: `site.js`, `serviceMenu.js`, `carCatalog.js`, `plans.js`,
  `offers.js`, `articles.js`, `homeFaq.js`, `legal.js`
- `public/assets/img/pioneer/`: 10 photos from the live pioneeruae.com
- `scripts/serve-out.mjs`, `DEPLOY_NOTES.md`

Local only, never committed: `.env.development.local` (points `npm run dev` at a local workshop backend).
