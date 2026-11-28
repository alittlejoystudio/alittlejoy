# A Little Joy Studio: Website Maintenance Manual

## How a change reaches the live site

1. **Edit the file** in your site folder (`a-little-joy`) with Notepad or VS Code, then save.
2. **Open GitHub Desktop.** Type a short summary (for example "Mark lily red out of stock") and click **Commit to main**.
3. **Click Push origin** at the top.
4. **Wait 1 to 2 minutes.** Vercel rebuilds the site. In Vercel, the Deployments tab shows **Ready** when it is live. Refresh with Ctrl+Shift+R.

Tip: make one change at a time and check the site after each push.

## Where everything lives

| What you want to change | File or folder |
|---|---|
| Ready-made bouquets, stem list, out-of-stock stems, bouquet price rule, ribbon colours | `lib/products.ts` |
| Add-ons (magnet, key chain, vase) and prices | `lib/pricing.ts` |
| Delivery fee, contact details, payment QR file name, language button | `lib/config.ts` |
| Any wording on the site | `lib/i18n.ts` |
| Bouquet and stem photos and videos | `public/products/` |
| Bead garden, Paint Me Pretty, live event pictures | `public/bead-garden.jpg`, `public/paint-me-pretty.jpg`, `public/live-event.jpg`, `public/live-event.mp4` |
| Live event gallery items | `components/LiveGallery.tsx` |
| Booth picture | `public/booth.svg` |
| Payment QR code | `public/payment-qr.jpg` |
| Email keys and PromptPay number | Vercel, Settings, Environment Variables (never in files) |

## Photos and videos

**Change a photo or video.** Put the new file in `public/products/` with exactly the same name as the old one and replace it. File names are case sensitive. Then commit and push.

**Good sizes.** Photos: portrait 4:5, about 800 x 1000 pixels, JPG, under 300 KB. Videos: MP4, about 720 pixels wide, under 5 MB.

**Names for stems.** A stem called `lily-red` uses `stem-lily-red.jpg` and `stem-lily-red.mp4`. In `lib/products.ts`, the end of its line decides what is used:

- `true` means photo and video
- `"photo"` means photo only, no play button
- nothing at the end means the placeholder drawing (`stem-<name>.svg`)

When you get a real photo and video for a stem that has a drawing, add the two files and change the line to end with `true`.

**Add or remove a video on a ready-made bouquet.** Add a line `video: "/products/your-video.mp4",` under the bouquet's `image:` line to show the play button. Delete that line to remove it.

**Delete a photo.** First remove it from the code, then delete the file in `public/products/`. Deleting the file first leaves a broken picture.

## Ready-made bouquets

Open `lib/products.ts` and find the `products` list. Each bouquet is one block:

```
{
  id: "rose",
  name: "Rose",
  price: 59,
  image: "/products/rose.jpg",
  video: "/products/rose.mp4",
},
```

- **Change a name or price:** edit the text inside the quotes or the number.
- **Mark out of stock:** add `soldOut: true,` inside the block. The card shows a Sold out badge and the buttons stop working. Delete that line when it is back in stock.
- **Add a new bouquet:** copy a whole block (from `{` to `},`), paste it under the others, and change the `id` (unique, no spaces), name, price and image.
- **Remove a bouquet:** delete its whole block.
- **Change the order:** cut and paste blocks. Order in the file is order on the site, 5 per row on wide screens.

Keep the commas and quotes exactly as they are.

## Build-your-own bouquet (stems)

Also in `lib/products.ts`.

- **Add a stem:** copy a `stem(...)` line, then change its id, role and names. Role is `"main"` or `"filler"`.
- **Remove a stem:** delete its line.
- **Mark a stem out of stock:** find `soldOutStems` and list its id, for example `["lily-red", "dogwood-pink"]`. Use `[]` when everything is back.
- **Change the price rule:** find `BOUQUET`. `basePrice` 59, `includedMain` and `includedFiller` 4 each, `extraMain` 7, `extraFiller` 5.
- **Ribbon colours:** the `RIBBONS` list (id, name, colour code).
- **Add-ons:** `ADDONS` in `lib/pricing.ts`. A price of 0 shows as Free.

When a row has more than 5 items, scroll arrows appear by themselves.

## Prices, delivery fee, contact and wording

- **Delivery fee:** `lib/config.ts`, `shippingFee` (now 40).
- **Contact buttons:** `lib/config.ts`, under `contact`. Leave line as `""` to hide the LINE button.
- **Any text on the site:** `lib/i18n.ts`, English block (`en`) and Thai block (`th`). Keep the quotes, and leave words in curly brackets such as `{count}` as they are.
- **Thai language button:** set `showLanguageSwitch` to `true` in `lib/config.ts`. Have the Thai wording checked first.

## Payment and order emails

- **Payment QR:** replace `public/payment-qr.jpg`, keeping the same name. Or add the Vercel variable `NEXT_PUBLIC_PROMPTPAY_ID` to generate a QR with the exact amount, then redeploy.
- **Order emails** use Resend. In Vercel, Settings, Environment Variables, set `RESEND_API_KEY`, `ORDER_TO_EMAIL` and `ORDER_FROM_EMAIL`. After changing a variable, redeploy.
- **Customer confirmation emails** only work after your own domain is verified in Resend.
- **Never** type keys or passwords into files in the folder.
- After any change here, place a small test order.

## If something goes wrong

| What you see | Likely cause and fix |
|---|---|
| Old photo still shows | Browser cache: Ctrl+Shift+R. Check the new file has the same name and was pushed. |
| A picture is broken | File name in the code does not match the file (capital letters, `.jpg` vs `.jpeg`). |
| Sold out does not appear | Must be `soldOut: true,` with a capital O. |
| Vercel shows a red Failed build | Usually a missing comma, quote or bracket, or a duplicate id. Open the failed deployment, read the log, fix the line it names. |
| You need to undo a change | GitHub Desktop, History, right-click the commit, Revert, then Push origin. |
| Site broken, need it back now | Vercel, Deployments, pick the last good one, Promote to Production. |
| No order emails | Check the three email variables in Vercel, check spam, redeploy after changes. |
