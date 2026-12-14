import { site } from "./site";

// 1499 -> "Rs 1,499" (same output on server and browser)
export const rs = (n) => "Rs " + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

// wa.me link: mobile par WhatsApp app, desktop par WhatsApp Web/Desktop mein seedha is number ki chat khulti hai
export const waLink = (text = site.waGreeting) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const discount = (p) => Math.round((1 - p.price / p.was) * 100);

export const productMessage = (p) =>
  `Assalam o Alaikum! I want to order ${p.name} (${p.size}), ${rs(p.price)}.`;

export function totals(price, qty) {
  const subtotal = price * qty;
  const delivery = subtotal >= site.freeDeliveryFrom ? 0 : site.deliveryCharge;
  return { subtotal, delivery, total: subtotal + delivery };
}

export function orderMessage({ product, qty, name, phone, city, address, notes }) {
  const t = totals(product.price, qty);
  return [
    "Assalam o Alaikum! I want to place an order:",
    "",
    `Product: ${product.name} (${product.size}) × ${qty}`,
    `Subtotal: ${rs(t.subtotal)}`,
    `Delivery: ${t.delivery ? rs(t.delivery) : "Free"}`,
    `Total: ${rs(t.total)} (Cash on delivery)`,
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `City: ${city}`,
    `Address: ${address}`,
    ...(notes ? [`Notes: ${notes}`] : []),
  ].join("\n");
}

// Chhote helpers
export const cx = (...c) => c.filter(Boolean).join(" ");
export const delay = (ms) => ({ "--d": `${ms}ms` });
