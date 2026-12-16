# Car rental website: Agadir, Taghazout, Tamraght

A fast, two-language website (English at `/`, French at `/fr`) for a car rental agency in Agadir.
Visitors choose a place, dates and a car, see the full price, and send a booking request by email or on WhatsApp.

Built with Next.js, TypeScript and Tailwind CSS. No database. Ready for Vercel.

---

## 1. What is still missing

The site never invents information. **Visitors never see a missing detail:** it is hidden,
and a missing price or deposit shows "Ask us on WhatsApp".
To see every gap as a yellow **[TO ADD]** label while you work, run `npm run dev`
(or set `NEXT_PUBLIC_SHOW_MISSING=1`).

**Business (`data/business.ts`)**
- [ ] Licence number (agrément), ICE and RC (registre du commerce): hidden until added
- [ ] Legal operator, only if the rentals are run by another licensed agency
- [ ] TikTok link (optional)
- [ ] Domain name: set `NEXT_PUBLIC_SITE_URL` on Vercel when you have it
- [ ] Opening days: the hours (09:00 – 21:00) are shown, but not which days

**Cars (`data/cars.ts`)** — for each of the 5 cars
- [ ] Air conditioning (yes / no), doors, number of large suitcases
- [ ] Number of cars of each model (`fleetCount`, never shown to visitors)
- [ ] Deposit for the Peugeot 208 Style and the Renault Clio 5 (they show "Ask us on WhatsApp")
- [ ] No-deposit supplement per day, if you offer one on cars that have a deposit
- [ ] Check the Peugeot photo: it shows a car badged **E-208** (electric), but your car is diesel
- [ ] Check you are allowed to use the Logan, Sandero and Peugeot photos (they look like manufacturer press photos)
- [ ] Check the Taghazout road photo (home page and Taghazout page): the car in it looks like a Dacia Duster, not one of your 5 models
- [ ] Check the no-deposit photo: it looks like a stock photo and is small (612 px wide)

**Prices and rules**
- [ ] High season dates and price increase (`data/seasons.ts`, empty for now)
- [ ] Surf rack price (`data/extras.ts`, hidden for now) and full cover price per day (hidden)
- [ ] In `data/rules.ts`: minimum age, years with licence, excess, mileage, fuel rule, cancellation, payment methods, accepted currencies
- [ ] Confirm that pick-up at your agency is free (`office` in `data/places.ts`)

**Texts and photos**
- [ ] About page: your story (hidden until written)
- [ ] Page photos still missing in `data/photos.ts`: about page, airport "how the meeting works" section, automatic "our automatic car" section
- [ ] Read the page texts in `i18n/landing.en.ts` / `landing.fr.ts` and check every sentence is true for you
  (for example where you meet customers at the airport)
- [ ] Privacy: how long you keep data, CNDP number
- [ ] **The terms, privacy and cookie pages are drafts and must be reviewed by a lawyer.**
- [ ] Real reviews in `data/reviews.ts` (the section stays hidden until you add one)

To find every gap: run `npm run dev` and look for the yellow labels, or search for `null` in the `data` folder.

---

## 2. Run it on your computer

You need [Node.js](https://nodejs.org) version 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000 (English) and http://localhost:3000/fr (French).

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site and checks for errors |
| `npm start` | Runs the built site |
| `npm run typecheck` | Checks the TypeScript types |
| `npm test` | Tests the price calculation and the form checks |

In local development, if email is not set up, booking requests are printed in the terminal instead of being sent.

---

## 3. Edit cars, prices and details

All your information lives in the **`data`** folder. You never need to touch the components.

| File | What is inside |
| --- | --- |
| `data/business.ts` | Name, phone, WhatsApp, email, address, hours, legal numbers, social links, currency, minimum days |
| `data/cars.ts` | Your cars, prices by rental length, deposits, photos |
| `data/seasons.ts` | High season dates and price increase |
| `data/extras.ts` | Child seat, second driver, surf rack, full cover |
| `data/places.ts` | Pick-up and return places, delivery and one-way fees |
| `data/rules.ts` | Insurance, documents, excess, mileage, fuel, cancellation, age, licence, payment |
| `data/packs.ts` | Surf, Family and Road trip packs (which car and extras) |
| `data/reviews.ts` | Real customer reviews |
| `data/photos.ts` | Photos for the home page, landing pages, packs and about page |

Rules for editing:
- Text goes between quotes: `model: "Dacia Logan",`
- Numbers have no quotes: `deposit: 3000,`
- `null` means "not known yet": the detail is hidden from visitors.
- `deposit: 0` means **no deposit**.
- Keep the commas at the end of lines.

**Prices by rental length.** Each car has three prices per day:
`priceTiers: tiers(330, 300, 280),` means 330 MAD per day for 3 to 6 days, 300 MAD for 7 to 29 days,
and 280 MAD for 30 days or more. The booking form picks the right one from the dates.
The minimum rental (3 days) is `minDays` in `data/business.ts`.

**High season.** In `data/seasons.ts`, add for example
`{ name: "Summer", from: "07-01", to: "08-31", increasePercent: 20 },`.
The increase applies when the pick-up date falls in that season.

**Add a car:** copy one whole block `{ ... },` in `data/cars.ts`, paste it below, and change the values.
The `slug` is the web address of the car page (`/cars/dacia-sandero-stepway`): use lowercase letters, numbers and dashes.
`gearbox` is `"manual"` or `"automatic"`, `fuel` is `"diesel"` or `"petrol"`. The filters on the site use them.

**How the total is calculated** (in `lib/pricing.ts`):
`days × price per day (for that length) + extras + return fee`.
Every started 24 hours counts as one day. Extras marked `"day"` are multiplied by the number of days.
The deposit is shown separately and is never added to the total.
If a price is missing, the total says "Ask us on WhatsApp" instead of a wrong number.

Examples with the current prices: 3 days = 990 MAD, 7 days = 2,100 MAD, 30 days = 8,400 MAD.
7 days with a child seat and a second driver = 2,800 MAD. 30 days returned in Casablanca = 9,800 MAD.

**All website texts** are in the **`i18n`** folder:
`en.ts` / `fr.ts` (common texts and home page), `landing.*.ts` (airport, Taghazout, no-deposit, automatic pages),
`pages.*.ts` (cars, booking form, FAQ, about, contact, legal pages). Keep the same keys in English and French.

---

## 4. Environment variables

Copy `.env.example` to `.env.local` for local tests. On Vercel, add them in
**Project → Settings → Environment Variables**, then redeploy.

| Name | Required | What it is |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Your website address, for example `https://www.atlascars.ma` |
| `NEXT_PUBLIC_EMAIL_BOOKING` | No | Set to `1` to turn on the "Send request" email button. Empty = WhatsApp only |
| `RESEND_API_KEY` | Only with email | Key from Resend, to email booking requests to you |
| `BOOKING_EMAIL_TO` | Only with email | Your email address (several: separate with commas) |
| `BOOKING_EMAIL_FROM` | No | Sender address after you verify your domain in Resend |
| `CALLMEBOT_PHONE`, `CALLMEBOT_API_KEY` | No | Free WhatsApp alert on your phone for each request |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | No | Free extra anti-spam check from Cloudflare |
| `NEXT_PUBLIC_GTM_ID` | No | Google Tag Manager ID, for example `GTM-XXXXXXX` |

### How booking requests reach you

**Now: WhatsApp only.** On the last step of `/book`, the customer presses
**Send my request on WhatsApp**. WhatsApp opens with the whole booking already written:
car, dates, places, extras, total, deposit, name, phone, email, flight and message,
plus the page code, for example `(TGZ)`. The customer only presses **Send**.
A website cannot press Send for the customer: that needs WhatsApp's paid Business API.

**Later: turn on email as well.** Set up Resend (below), add `NEXT_PUBLIC_EMAIL_BOOKING=1`
in Vercel, then redeploy. The form then shows two buttons: **Send request** (email) and
**Continue on WhatsApp**.

### Email with Resend (free)
1. Create a free account at https://resend.com (3,000 emails a month, 100 a day).
2. Go to **API Keys → Create API Key**. Copy it into `RESEND_API_KEY`.
3. Put your email in `BOOKING_EMAIL_TO`.
4. Without a verified domain, Resend only delivers to **the email of your Resend account**, so use that address.
5. Better: in Resend, go to **Domains**, add your domain and the DNS records it gives you.
   Then set `BOOKING_EMAIL_FROM` to something like `Bookings <bookings@your-domain.com>`.

When a customer sends a request, you receive an email with the full booking, the price, their phone,
the page they came from and (if they accepted cookies) the ad source. Press **Reply** to answer the customer by email,
or use the **Reply on WhatsApp** link.

If email is not set up in production, the form tells the customer to continue on WhatsApp instead.

### WhatsApp alert on your phone with CallMeBot (free, optional)
CallMeBot is a free, unofficial service. Use it as a bonus; email stays the main channel.
1. Follow the steps at https://www.callmebot.com/blog/free-api-whatsapp-messages/ (send one WhatsApp message to their number to get your API key).
2. Set `CALLMEBOT_PHONE` (your number with country code, for example `+212600000000`) and `CALLMEBOT_API_KEY`.

### "Continue on WhatsApp"
This needs no account and is free: it opens WhatsApp with the full booking already written.
Every WhatsApp message ends with a short code showing where it came from:

| Code | Page |
| --- | --- |
| `(HOME)` | Home page |
| `(AIRPORT)` | Agadir airport page |
| `(TGZ)` | Taghazout page |
| `(NODEP)` | No-deposit page |
| `(AUTO)` | Automatic page |
| `(CARS)` | Cars list |
| `(CAR-<SLUG>)` | A car page |
| `(BOOK-<CODE>)` | Booking form, with the page the visitor started from, for example `(BOOK-TGZ)` |
| `(FAQ)`, `(CONTACT)`, `(ABOUT)`, `(LEGAL)` | Other pages |

---

## 5. Add your photos

Only use your own photos. Never use photos found on the internet.

1. Put the original in `photos-originals/cars/`, for example `photos-originals/cars/dacia-sandero-stepway.jpg`.
   Use landscape photos, at least 1600 pixels wide if you can.
2. Add a line for it in the `JOBS` list at the top of `scripts/crop-photos.py`, for example
   `("photos-originals/cars/dacia-sandero-stepway.jpg", "public/cars/dacia-sandero-stepway.jpg", 0.50, 0.50),`
   (the two numbers place the centre of the crop). Then crop them all the same way (16:10, at most 1600 px wide, compressed):
   ```bash
   python3 scripts/crop-photos.py
   ```
   This writes the cropped files to `public/cars/` (it needs Python and Pillow: `pip install pillow`).
3. In `data/cars.ts`, set `photo: "/cars/dacia-sandero-stepway.jpg"` and describe what the photo shows:
   `photoAlt: { en: "White Dacia Sandero Stepway parked by the beach", fr: "Dacia Sandero Stepway blanche garée près de la plage" },`
4. The site also resizes and compresses photos for each screen.

The other photos (home page, landing pages, packs, about page) are set in **`data/photos.ts`**.
Put the file in `public/photos/` and write its path next to the matching name,
for example `"airport.hero": "/photos/airport-arrivals.jpg",`.
Until a photo is added, visitors see a calm coloured panel (with the car name for cars).

**Logo.** Your original is in `photos-originals/brand/logo.png`. Its white letters would not show on the
light website, so `python3 scripts/make-logo.py` makes dark-letter copies in `public/brand/`.
Run it again if you change the logo.

---

## Colours and fonts

The colours come from the HAYFA CARS logo and are set in one place, `app/globals.css` (the `@theme` block):
navy `#0a1f33` for text, logo blue `#009be0` for booking buttons only (with navy text), darker blue
`#00669e` for links and outlines, and a silver-white page background. Each text colour passes the
WCAG AA contrast check. Headings use Open Sans (close to the logo lettering); body text uses
Atkinson Hyperlegible, designed for easy reading.

---

## 6. Put it online with Vercel

1. Push this project to GitHub (already done: `blm72059-coder/rental-cars`).
2. Go to https://vercel.com, sign in with GitHub, click **Add New → Project** and choose the repository.
3. Click **Deploy**. Leave the settings as they are.
4. Add the environment variables (section 4) and click **Redeploy**.
5. Connect your domain in **Settings → Domains**, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

Each time you change a file on GitHub, Vercel updates the site automatically.

After going live:
- Submit `https://your-domain.com/sitemap.xml` in Google Search Console.
- Test a booking request yourself, in English and French.

---

## 7. Tracking and cookies

- Google Tag Manager loads **only after the visitor clicks Accept**. Consent Mode v2 is set to "denied" by default.
- "Accept" and "Reject" have the same size and style. Visitors can change their choice with **Cookie settings** in the footer.
- Events sent to the `dataLayer` (never with names, phone numbers or emails):

| Event | When | Data |
| --- | --- | --- |
| `view_car` | A car page is opened | page, car, total_price (price per day), currency |
| `start_booking` | The booking form is opened | page, car |
| `submit_booking` | A request is sent by form or WhatsApp | page, car, total_price, currency, method |
| `click_whatsapp` | Any WhatsApp button is clicked | page, car |
| `click_phone` | A phone link is clicked | page |

- `utm_source`, `utm_campaign` and `gclid` are saved (30 days) only after consent, and added to the booking email.
- In GTM, create triggers of type **Custom Event** with these event names.

---

## 8. How the booking works

1. **Step 1:** pick-up place, return place, dates and times.
2. **Step 2:** car.
3. **Step 3:** extras, name, phone, email, flight number (optional), message.

The total is always visible. Every field is checked, with a clear message next to it.
The customer then chooses **Send request** (email to you) or **Continue on WhatsApp**.
The page says clearly that the booking is confirmed only after you reply. There is no fake availability.

Spam protection: a hidden field that only robots fill in, a minimum time to fill the form,
a limit of 5 requests per 10 minutes per visitor, and the optional Turnstile check.

**Online payment later:** the price is already recalculated on the server (`quoteFor()` in `lib/booking.ts`),
and each request has a `status` (`requested`, `confirmed`, `awaiting_payment`, `paid`, `cancelled`).
A payment step can be added in `app/api/booking/route.ts` where the comment "Payment, later" is.

---

## 9. Project structure

```
app/[lang]/            Pages (English and French share the same files)
app/api/booking/       Receives booking requests and sends the email
components/            Page sections, booking form, layout, tracking
data/                  YOUR INFORMATION: cars, prices, extras, places, rules
i18n/                  All website texts, English and French
lib/                   Price calculation, form checks, WhatsApp links, tracking
proxy.ts               Serves English at "/" and French at "/fr"
tests/                 Tests for prices and form checks
```

Checked before delivery: build and types pass, 13 tests pass, all 34 pages and links work in both languages,
every page has a unique title and description, layout checked at 390, 768 and 1440 pixels,
and mobile Lighthouse scores of 96 or more for performance, accessibility, best practices and SEO.
