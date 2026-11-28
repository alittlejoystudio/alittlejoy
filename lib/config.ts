// Edit this file to change shop-wide settings.

export const siteConfig = {
  name: "A Little Joy Studio",

  // Language button (EN / ไทย) in the header. false = hidden and the site stays in English.
  // Set to true to bring the Thai version back (all Thai text is still in lib/i18n.ts).
  showLanguageSwitch: false,

  // Added to every order that has at least one item. Set to 0 for free shipping.
  shippingFee: 40,

  // PromptPay ID (phone or national ID). Set it here or with NEXT_PUBLIC_PROMPTPAY_ID.
  // If empty, the static QR image below is shown instead.
  promptPayId: process.env.NEXT_PUBLIC_PROMPTPAY_ID || "",

  // Static QR image used when promptPayId is empty.
  // Replace public/payment-qr.svg (or point this at your own png/jpg in /public).
  qrImage: "/payment-qr.jpg",

  // Contact details shown in the "Custom orders" section.
  // Leave a value empty ("") to hide that button.
  contact: {
    email: "alittlejoy.studio@proton.me",
    instagram: "alittlejoy.studio", // handle only, e.g. "alittlejoystudio"
    line: "", // LINE ID or full link, e.g. "@alittlejoy" or "https://line.me/ti/p/xxxx"
  },
};
