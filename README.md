# A Little Joy Studio

Website for A Little Joy Studio: tiny beaded flowers and hand-painted keepsakes.
Built with Next.js, deployed on Vercel.

- English / Thai switch (top right)
- Cart, then checkout with your payment QR, payment-slip upload, and the order emailed to you (plus an automatic order-received email to the customer once your domain is verified)
- Prices are always recalculated on the server, so a customer cannot change them in the browser

## Run it on your computer

Needs Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev
```

Open http://localhost:3000. Without email keys, orders are printed in the terminal instead of emailed, so you can test the whole checkout.

## Things to fill in (in this order)

1. **Contact buttons**: `lib/config.ts` > `contact` (email, Instagram handle, LINE). Empty ones are hidden.
2. **Payment QR**: either
   - set `NEXT_PUBLIC_PROMPTPAY_ID` to your PromptPay phone number or ID. The checkout then shows a QR with the exact order amount filled in, or
   - replace `public/payment-qr.svg` with your own QR image (and update `qrImage` in `lib/config.ts` if the file name changes).
3. **Photos**: see "Where each photo lives" below.
4. **Shipping fee**: `shippingFee` in `lib/config.ts` (0 = free).
5. **New products**: add an entry in `lib/products.ts` (English and Thai name, price, image).
6. **Text**: all wording for both languages is in `lib/i18n.ts`.

## Where each photo lives

| Where it shows | File to replace | Size and notes |
| --- | --- | --- |
| Top of the page (hero) | `public/bead-garden.jpg` | Portrait 4:5, about 1000 x 1275 px |
| Paint Me Pretty section | `public/paint-me-pretty.jpg` | Portrait 4:5, about 1000 x 1250 px |
| Each product card | files in `public/products/`, then update `image` in `lib/products.ts` | Portrait 4:5, about 800 x 1000 px |
| Product video (optional) | `.mp4` in `public/products/`, plus a `video:` line in `lib/products.ts` | About 720 px wide, under 5 MB |
| Browser tab icon | `app/icon.svg` | Small square image |

Keep each photo as a JPG under about 300 KB (the free tool squoosh.app shrinks them). If you save a photo under the same file name, the site picks it up without any code change. Also update the photo descriptions (alt text) in `lib/i18n.ts` (`beadGardenAlt`, `paintAlt`). The comments marked `PHOTO TO REPLACE` in `components/Home.tsx` and `lib/products.ts` point to the same places.

## Order emails (Resend)

1. Create a free account at https://resend.com and make an API key.
2. Set these three values (in `.env.local`, and in Vercel, see below):
   - `RESEND_API_KEY`: your key
   - `ORDER_TO_EMAIL`: where orders should arrive. Until you verify your own domain in Resend, this must be the same email you signed up to Resend with.
   - `ORDER_FROM_EMAIL`: leave as `A Little Joy Studio <onboarding@resend.dev>` for now.

Each order email contains the items, total, customer details, delivery address, and the slip as an attachment. Replying to it goes to the customer.

## Talking to customers

Journey: the customer orders and uploads the slip, then gets an order-received email, then you check the payment and ship, then you send the tracking number.

- **Order received email (automatic).** Resend only lets you email other people once you verify your own domain. To turn this on:
  1. In Resend open **Domains > Add Domain** and enter your domain (for example `alittlejoystudio.com`).
  2. Add the DNS records Resend shows you at the company where you bought the domain, then wait for "Verified".
  3. Change `ORDER_FROM_EMAIL` to something like `A Little Joy Studio <orders@alittlejoystudio.com>` (locally and in Vercel), then redeploy.

  Until then, customers see the order number on screen and you receive every order as usual. The customer email is skipped automatically while the sender is still `onboarding@resend.dev`.
- **Tracking number.** Reply to the order email you receive. The reply goes to the customer. Ready-made English and Thai wording is in `MESSAGE-TEMPLATES.md`.
- **LINE.** Checkout has an optional LINE ID field; it appears in your order email.

## Put it on GitHub and Vercel

```bash
git init
git add .
git commit -m "First version of A Little Joy Studio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/a-little-joy.git
git push -u origin main
```

(Create the empty repository `a-little-joy` on github.com first, without a README.)

Then on https://vercel.com: **Add New > Project > import the repo > Deploy**.
Before the first order, open **Project > Settings > Environment Variables**, add the variables from the section above, then redeploy (Deployments > the latest one > Redeploy).

From then on, every `git push` updates the live site automatically.
