import { NextResponse } from "next/server";
import { priceItems, addonNames, type Opts } from "@/lib/pricing";
import { describeStems, getRibbon, type StemCounts } from "@/lib/products";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";

const MAX_SLIP_BYTES = 4 * 1024 * 1024;
const SLIP_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function text(fd: FormData, key: string, max: number): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function makeOrderNo(): string {
  // Date in Bangkok time, so the number matches the shop owner's calendar.
  const d = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("-", "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ALJ-${d}-${rand}`;
}

type Line = { product: { name: { en: string; th: string }; price: number }; qty: number; opts: Opts; stems?: StemCounts; ribbon?: string; unit: number };

const label = (l: Line, lang: "en" | "th") => {
  const extra = addonNames(l.opts, lang);
  const rib = getRibbon(l.ribbon)?.name[lang];
  const base = l.stems
    ? `${l.product.name[lang]}: ${describeStems(l.stems, lang)}${rib ? ` | ${lang === "th" ? "ริบบิ้น" : "Ribbon"}: ${rib}` : ""}`
    : l.product.name[lang];
  return extra.length ? `${base} (+ ${extra.join(", ")})` : base;
};

function customerEmail(o: {
  lang: "en" | "th";
  orderNo: string;
  name: string;
  lines: Line[];
  shipping: number;
  total: number;
  address: string;
  hasLine: boolean;
}) {
  const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;
  const th = o.lang === "th";
  const L = th
    ? {
        subject: `เราได้รับคำสั่งซื้อ ${o.orderNo} แล้ว`,
        hello: `ขอบคุณ ${o.name}`,
        p1: "เราได้รับคำสั่งซื้อและสลิปการโอนเงินของคุณแล้ว เราจะตรวจสอบการชำระเงิน แล้วแพ็กสินค้าให้อย่างพิถีพิถัน",
        p2: `เมื่อจัดส่งแล้ว เราจะส่งเลขพัสดุให้ทางอีเมล${o.hasLine ? "และ LINE" : ""}`,
        no: "เลขที่คำสั่งซื้อ",
        ship: "ค่าจัดส่ง",
        free: "ฟรี",
        total: "ยอดรวม",
        to: "ที่อยู่จัดส่ง",
        reply: "ตอบกลับอีเมลนี้เพื่อติดต่อเราได้เลย",
      }
    : {
        subject: `We received your order ${o.orderNo}`,
        hello: `Thank you, ${o.name}!`,
        p1: "We've received your order and payment slip. We'll check your payment and then pack your order with care.",
        p2: `We'll send you the tracking number by email${o.hasLine ? " and LINE" : ""} as soon as it ships.`,
        no: "Order number",
        ship: "Shipping",
        free: "Free",
        total: "Total",
        to: "Delivery to",
        reply: "Just reply to this email if you have any questions.",
      };

  const rows = o.lines
    .map(
      (l) =>
        `<tr><td style="padding:5px 12px 5px 0">${esc(label(l, o.lang))}</td><td style="padding:5px 12px">× ${l.qty}</td><td style="padding:5px 0;text-align:right">${baht(l.unit * l.qty)}</td></tr>`
    )
    .join("");

  const html = `
<div style="font-family:Arial,'Noto Sans Thai',sans-serif;color:#4e3b37;max-width:520px;background:#f7f1e7;padding:28px;border-radius:16px">
  <h2 style="margin:0 0 12px;color:#80645f;font-family:Georgia,serif">${esc(L.hello)}</h2>
  <p style="margin:0 0 10px;line-height:1.6">${esc(L.p1)}</p>
  <p style="margin:0 0 18px;line-height:1.6">${esc(L.p2)}</p>
  <p style="margin:0 0 10px"><b>${esc(L.no)}:</b> ${esc(o.orderNo)}</p>
  <table style="border-collapse:collapse;width:100%;background:#ffffff;border-radius:10px;padding:8px">${rows}
    <tr><td colspan="2" style="padding:5px 12px 5px 0;color:#80645f">${esc(L.ship)}</td><td style="text-align:right">${o.shipping === 0 ? esc(L.free) : baht(o.shipping)}</td></tr>
    <tr><td colspan="2" style="padding:8px 12px 5px 0;border-top:2px solid #e8c9c6"><b>${esc(L.total)}</b></td><td style="text-align:right;border-top:2px solid #e8c9c6"><b>${baht(o.total)}</b></td></tr>
  </table>
  <p style="margin:18px 0 4px"><b>${esc(L.to)}</b></p>
  <p style="margin:0 0 18px;white-space:pre-line">${esc(o.address)}</p>
  <p style="margin:0;color:#80645f;font-size:14px">${esc(L.reply)}<br>${esc(siteConfig.name)}</p>
</div>`;

  const text = [
    L.hello,
    "",
    L.p1,
    L.p2,
    "",
    `${L.no}: ${o.orderNo}`,
    ...o.lines.map((l) => `${label(l, o.lang)} x ${l.qty} = ${baht(l.unit * l.qty)}`),
    `${L.ship}: ${o.shipping === 0 ? L.free : baht(o.shipping)}`,
    `${L.total}: ${baht(o.total)}`,
    "",
    `${L.to}: ${o.address}`,
    "",
    L.reply,
    siteConfig.name,
  ].join("\n");

  return { subject: L.subject, html, text };
}

async function sendMail(apiKey: string, payload: Record<string, unknown>) {
  return fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return fail("bad_request", 400);
  }

  // Honeypot: bots fill the hidden field. Pretend success so they move on.
  if (text(fd, "website", 200)) {
    return NextResponse.json({ ok: true, orderNo: "ALJ-OK" });
  }

  const name = text(fd, "name", 120);
  const phone = text(fd, "phone", 40);
  const email = text(fd, "email", 160);
  const address = text(fd, "address", 600);
  const note = text(fd, "note", 600);
  const lang: "en" | "th" = text(fd, "lang", 4) === "th" ? "th" : "en";
  const lineId = text(fd, "line", 80);

  if (!name || !phone || !address || !emailRe.test(email)) return fail("invalid_details", 400);

  let rawItems: unknown;
  try {
    rawItems = JSON.parse(text(fd, "items", 8000));
  } catch {
    return fail("invalid_items", 400);
  }
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 30) {
    return fail("invalid_items", 400);
  }
  const items = rawItems.map((i) => ({
    id: String((i as { id?: unknown }).id ?? ""),
    qty: Math.floor(Number((i as { qty?: unknown }).qty)),
    opts: ((i as { opts?: unknown }).opts ?? {}) as Opts,
    stems: (i as { stems?: Record<string, unknown> }).stems,
    ribbon: (i as { ribbon?: unknown }).ribbon as string | undefined,
  }));
  if (items.some((i) => !Number.isFinite(i.qty) || i.qty < 1 || i.qty > 99)) {
    return fail("invalid_items", 400);
  }

  // Prices always come from the product list on the server.
  const order = priceItems(items);
  if (order.lines.length === 0 || order.lines.length !== items.length) {
    return fail("invalid_items", 400);
  }

  const slip = fd.get("slip");
  if (!(slip instanceof File) || slip.size === 0) return fail("missing_slip", 400);
  const ext = SLIP_TYPES[slip.type];
  if (!ext || slip.size > MAX_SLIP_BYTES) return fail("invalid_slip", 400);

  const orderNo = makeOrderNo();
  const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;

  const rows = order.lines
    .map(
      (l) =>
        `<tr><td style="padding:6px 12px 6px 0">${esc(label(l, "en"))}</td><td style="padding:6px 12px">× ${l.qty}</td><td style="padding:6px 0;text-align:right">${baht(l.unit * l.qty)}</td></tr>`
    )
    .join("");

  const html = `
<div style="font-family:Arial,sans-serif;color:#4b3b48;max-width:560px">
  <h2 style="color:#c8607f;margin:0 0 4px">New order ${esc(orderNo)}</h2>
  <p style="margin:0 0 16px;color:#8a7686">Payment slip attached. Please check it against your bank before packing.</p>
  <table style="border-collapse:collapse;width:100%">${rows}
    <tr><td colspan="2" style="padding:6px 12px 6px 0;color:#8a7686">Shipping</td><td style="text-align:right">${order.shipping === 0 ? "Free" : baht(order.shipping)}</td></tr>
    <tr><td colspan="2" style="padding:10px 12px 6px 0;border-top:2px solid #f0dde2"><b>Total to receive</b></td><td style="text-align:right;border-top:2px solid #f0dde2"><b>${baht(order.total)}</b></td></tr>
  </table>
  <h3 style="margin:24px 0 6px">Customer</h3>
  <p style="margin:0;line-height:1.6">
    ${esc(name)}<br>
    Phone: ${esc(phone)}<br>
    Email: ${esc(email)}<br>
    ${lineId ? `LINE: ${esc(lineId)}<br>
    ` : ""}Site language: ${lang === "th" ? "Thai" : "English"}
  </p>
  <h3 style="margin:18px 0 6px">Delivery address</h3>
  <p style="margin:0;white-space:pre-line">${esc(address)}</p>
  ${note ? `<h3 style="margin:18px 0 6px">Note</h3><p style="margin:0;white-space:pre-line">${esc(note)}</p>` : ""}
  <p style="margin:24px 0 0;color:#8a7686;font-size:13px">Reply to this email to message the customer directly (for example to send the tracking number).</p>
</div>`;

  const plain = [
    `New order ${orderNo}`,
    ...order.lines.map((l) => `${label(l, "en")} x ${l.qty} = ${baht(l.unit * l.qty)}`),
    `Shipping: ${order.shipping === 0 ? "Free" : baht(order.shipping)}`,
    `Total: ${baht(order.total)}`,
    "",
    `${name} | ${phone} | ${email}${lineId ? ` | LINE: ${lineId}` : ""}`,
    address,
    note ? `Note: ${note}` : "",
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ORDER_TO_EMAIL;
  const from = process.env.ORDER_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      console.error("Order email is not configured: set RESEND_API_KEY and ORDER_TO_EMAIL.");
      return fail("email_not_configured", 500);
    }
    // Local development without keys: show the order in the terminal instead.
    console.log(`\n[dev] Order not emailed (no RESEND_API_KEY / ORDER_TO_EMAIL)\n${plain}\nslip: ${slip.name} (${slip.size} bytes)\n`);
    return NextResponse.json({ ok: true, orderNo, dev: true });
  }

  const content = Buffer.from(await slip.arrayBuffer()).toString("base64");
  const res = await sendMail(apiKey, {
    from,
    to: [to],
    reply_to: email,
    subject: `New order ${orderNo} - ${baht(order.total)}`,
    html,
    text: plain,
    attachments: [{ filename: `slip-${orderNo}.${ext}`, content }],
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return fail("email_failed", 502);
  }

  // Confirmation to the customer. Resend only allows sending to other people
  // once your own domain is verified, so this is skipped while the sender is still
  // the shared onboarding@resend.dev address. A failure here never blocks the order.
  let emailed = false;
  if (!/resend\.dev/i.test(from)) {
    try {
      const c = customerEmail({
        lang,
        orderNo,
        name,
        lines: order.lines,
        shipping: order.shipping,
        total: order.total,
        address,
        hasLine: Boolean(lineId),
      });
      const r = await sendMail(apiKey, {
        from,
        to: [email],
        reply_to: to,
        subject: c.subject,
        html: c.html,
        text: c.text,
      });
      emailed = r.ok;
      if (!r.ok) console.error("Customer email failed", r.status, await r.text());
    } catch (err) {
      console.error("Customer email error", err);
    }
  }

  return NextResponse.json({ ok: true, orderNo, emailed });
}
