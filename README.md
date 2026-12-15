# Car rental website: Agadir, Taghazout, Tamraght

A fast, two-language website (English at `/`, French at `/fr`) for a car rental agency in Agadir.
Visitors choose a place, dates and a car, see the full price, and send a booking request by email or on WhatsApp.

Built with Next.js, TypeScript and Tailwind CSS. No database. Ready for Vercel.

---

## 1. What you must add before going live

The site never invents information. Anything missing shows on the page as a yellow **[TO ADD]** label.
Replace these before you publish:

**In `data/business.ts`**
- [ ] Business name
- [ ] WhatsApp number (international format, digits only, for example `212600000000`)
- [ ] Phone number as displayed
- [ ] Email
- [ ] Address
- [ ] Opening hours (English and French)
- [ ] Licence number
- [ ] Legal operator of the rentals, if it is another licensed agency
- [ ] Currency: `"EUR"` or `"MAD"` (set to `"EUR"` now)
- [ ] Instagram and Google Maps links (optional)

**In `data/cars.ts`** — for each car:
- [ ] Model, year, gearbox, type, seats, doors, suitcases, fuel, air conditioning
- [ ] Price per day and refundable deposit
- [ ] Photo and photo description
- The four cars there now are empty slots. Add or remove cars as you need.

**In `data/extras.ts`**
- [ ] Price of: child seat, surf rack, second driver, no-deposit option (and whether each is per day or per rental)

**In `data/places.ts`**
- [ ] Delivery fee for each place: airport, Agadir city, Taghazout, Tamraght, office
- [ ] Check `chargeReturnFee` (now `true`: the fee is charged for pick-up AND for return at that place)

**In `data/rules.ts`** (English and French)
- [ ] Insurance, excess, mileage, fuel rule, cancellation, minimum age, licence, no-deposit conditions, payment

**In `data/reviews.ts`**
- [ ] Real reviews only. The reviews section stays hidden until you add one.

**Texts in `i18n/pages.en.ts` and `i18n/pages.fr.ts`**
- [ ] About page: your story
- [ ] Terms: applicable law and court
- [ ] Privacy: how long you keep data, other services you use, CNDP number
- [ ] Cookies: exact list of Google cookies
- [ ] **All three legal pages are drafts and must be reviewed by a lawyer.**

**Photos** — every grey-blue box marked **PHOTO TO ADD** says which photo to take (see section 5).

**Please also read the page texts** in `i18n/landing.en.ts` / `landing.fr.ts` and check that every
sentence is true for your agency (for example: where you meet customers at the airport, how you return cars).

To find every remaining placeholder, search the project for `TO ADD` and for `null` in the `data` folder.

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
| `data/business.ts` | Name, phone, WhatsApp, email, address, hours, licence, currency |
| `data/cars.ts` | Your cars, prices per day, deposits, photos |
| `data/extras.ts` | Child seat, surf rack, second driver, no-deposit option |
| `data/places.ts` | Pick-up and return places, delivery fees, WhatsApp codes |
| `data/rules.ts` | Insurance, excess, mileage, fuel, cancellation, age, licence |
| `data/packs.ts` | Surf, Family and Road trip packs (which extras they include) |
| `data/reviews.ts` | Real customer reviews |
| `data/photos.ts` | Photos for the home page, landing pages, packs and about page |

Rules for editing:
- Text goes between quotes: `name: "Atlas Cars",`
- Numbers have no quotes: `pricePerDay: 35,`
- `null` means "not known yet" and shows **[TO ADD]**.
- Keep the commas at the end of lines.

**Add a car:** copy one whole block `{ ... },` in `data/cars.ts`, paste it below, and change the values.
The `slug` is the web address of the car page (`/cars/dacia-sandero`): use lowercase letters, numbers and dashes.

**How the total is calculated** (in `lib/pricing.ts`):
`days × price per day + extras + delivery fees`.
Every started 24 hours counts as one day. Extras marked `"day"` are multiplied by the number of days.
The refundable deposit is shown separately and is never added to the total.
If any price is still `null`, the total shows **[TO ADD]** instead of a wrong number.

**All website texts** are in the **`i18n`** folder:
`en.ts` / `fr.ts` (common texts and home page), `landing.*.ts` (airport, Taghazout, no-deposit, automatic/SUV pages),
`pages.*.ts` (cars, booking form, FAQ, about, contact, legal pages). Keep the same keys in English and French.

---

## 4. Environment variables

Copy `.env.example` to `.env.local` for local tests. On Vercel, add them in
**Project → Settings → Environment Variables**, then redeploy.

| Name | Required | What it is |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Your website address, for example `https://www.atlascars.ma` |
| `RESEND_API_KEY` | Yes | Key from Resend, to email booking requests to you |
| `BOOKING_EMAIL_TO` | Yes | Your email address (several: separate with commas) |
| `BOOKING_EMAIL_FROM` | No | Sender address after you verify your domain in Resend |
| `CALLMEBOT_PHONE`, `CALLMEBOT_API_KEY` | No | Free WhatsApp alert on your phone for each request |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | No | Free extra anti-spam check from Cloudflare |
| `NEXT_PUBLIC_GTM_ID` | No | Google Tag Manager ID, for example `GTM-XXXXXXX` |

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
| `(AUTO)` | Automatic and SUV page |
| `(CARS)` | Cars list |
| `(CAR-<SLUG>)` | A car page |
| `(BOOK-<CODE>)` | Booking form, with the page the visitor started from, for example `(BOOK-TGZ)` |
| `(FAQ)`, `(CONTACT)`, `(ABOUT)`, `(LEGAL)` | Other pages |

---

## 5. Add your photos

1. Use real photos, landscape, at least 1600 pixels wide, JPG or WebP. Keep each file under 500 KB if you can.
2. Put car photos in `public/cars/`, for example `public/cars/dacia-sandero.jpg`.
3. In `data/cars.ts`, set `photo: "/cars/dacia-sandero.jpg"` and describe it:
   `photoAlt: { en: "White Dacia Sandero parked by the beach", fr: "Dacia Sandero blanche garée près de la plage" },`
4. The site resizes and compresses photos automatically.

The other photos (home page, landing pages, packs, about page) are set in **`data/photos.ts`**.
Each placeholder on the site says which photo to take. Put the file in `public/photos/` and write its path
next to the matching name, for example `"airport.hero": "/photos/airport-arrivals.jpg",`.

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
