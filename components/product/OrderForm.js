"use client";
import { useState } from "react";
import styles from "./OrderForm.module.css";
import Button from "@/components/ui/Button";
import { products } from "@/lib/site";
import { cx, orderMessage, rs, totals, waLink } from "@/lib/utils";

const REQUIRED = ["name", "phone", "city", "address"];
const TEXT_FIELDS = [
  ["name", "Full name", "text", "name"],
  ["phone", "Phone number", "tel", "tel"],
  ["city", "City", "text", "address-level2"],
];
const clamp = (n) => Math.max(1, Math.min(20, Number(n) || 1));

// Order form: customer details bharta hai, WhatsApp mein poora order type ho kar khulta hai
export default function OrderForm() {
  const [f, setF] = useState({ name: "", phone: "", city: "", address: "", notes: "", product: products[1].id, qty: 1 });
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const step = (d) => setF((s) => ({ ...s, qty: clamp(Number(s.qty) + d) }));

  const product = products.find((p) => p.id === f.product) ?? products[0];
  const qty = clamp(f.qty);
  const t = totals(product.price, qty);
  const v = (k) => String(f[k]).trim();
  const missing = REQUIRED.filter((k) => !v(k));
  const bad = (k) => tried && !v(k);

  const href = waLink(
    orderMessage({ product, qty, name: v("name"), phone: v("phone"), city: v("city"), address: v("address"), notes: v("notes") })
  );

  const onSend = (e) => {
    setTried(true);
    if (missing.length) {
      e.preventDefault();
      document.getElementById(`o-${missing[0]}`)?.focus();
    } else setSent(true);
  };

  return (
    <form className={styles.card} onSubmit={(e) => e.preventDefault()} noValidate>
      <h3>Order form</h3>
      <div className={styles.row}>
        {TEXT_FIELDS.map(([k, label, type, ac]) => (
          <label key={k} className={cx(styles.field, bad(k) && styles.bad)}>
            {label}
            <input id={`o-${k}`} type={type} autoComplete={ac} value={f[k]} onChange={set(k)} aria-invalid={bad(k) || undefined} />
          </label>
        ))}
        <div className={styles.field}>
          <label htmlFor="o-qty">Quantity</label>
          <div className={styles.qty}>
            <button type="button" onClick={() => step(-1)} aria-label="One less">−</button>
            <input id="o-qty" type="number" min="1" max="20" inputMode="numeric" value={f.qty} onChange={set("qty")} onBlur={() => setF((s) => ({ ...s, qty: clamp(s.qty) }))} />
            <button type="button" onClick={() => step(1)} aria-label="One more">+</button>
          </div>
        </div>
      </div>
      <label className={cx(styles.field, bad("address") && styles.bad)}>
        Full address
        <textarea id="o-address" rows="2" autoComplete="street-address" value={f.address} onChange={set("address")} aria-invalid={bad("address") || undefined} />
      </label>
      <label className={styles.field}>
        Product
        <select id="o-product" value={f.product} onChange={set("product")}>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}, {p.size}, {rs(p.price)}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        Notes (optional)
        <input id="o-notes" type="text" value={f.notes} onChange={set("notes")} />
      </label>

      <dl className={styles.sum}>
        <div>
          <dt>Subtotal</dt>
          <dd>{rs(t.subtotal)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd className={t.delivery ? undefined : styles.free}>{t.delivery ? rs(t.delivery) : "Free"}</dd>
        </div>
        <div className={styles.total}>
          <dt>Total (cash on delivery)</dt>
          <dd>
            <span key={t.total} className={styles.bump}>
              {rs(t.total)}
            </span>
          </dd>
        </div>
      </dl>

      {tried && missing.length > 0 && (
        <p className={styles.err} role="alert">
          Please fill in your name, phone, city and address.
        </p>
      )}
      {sent && missing.length === 0 && (
        <p className={styles.ok} role="status">
          WhatsApp opened with your order. Press send there to confirm.
        </p>
      )}
      <Button href={href} variant="wa" whatsapp block onClick={onSend}>
        Send order on WhatsApp
      </Button>
      <p className={styles.fine}>WhatsApp opens with your order typed in. Press send, and we confirm it in the chat.</p>
    </form>
  );
}
