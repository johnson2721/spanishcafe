/**
 * Client-side order helpers.
 *
 * The site is published as a static site on GitHub Pages, where there is no
 * Node.js server, database or SMTP connection. In that mode an order is:
 *   1. validated in the browser,
 *   2. given an order number,
 *   3. stored in `localStorage` on the customer's device, and
 *   4. handed off to the café through WhatsApp (one tap, prefilled message).
 *
 * When the same code runs on a Node host (Vercel, Railway, VPS) the
 * `/api/orders` route in `server/backend` takes over instead — see
 * `placeOrder` in `src/app/page.tsx`.
 */

export const CAFE_WHATSAPP_NUMBER = "254723085103";
export const ORDERS_STORAGE_KEY = "spanishcafe:orders";

/**
 * Every order is emailed here automatically when it is placed.
 *
 * The published site is static, so there is no server to send mail. FormSubmit
 * (https://formsubmit.co) accepts a plain POST with no API key and forwards it
 * as an email — that is what keeps "the kitchen gets an email" working on
 * GitHub Pages. The very first submission triggers a one-time activation email
 * to this address; after it is confirmed, every later order is delivered.
 */
export const ORDER_NOTIFY_EMAIL = "ddeltaj@gmail.com";
const ORDER_EMAIL_ENDPOINT = `https://formsubmit.co/ajax/${ORDER_NOTIFY_EMAIL}`;

/**
 * PayHero "Lipwa" payment page for the café's M-PESA channel.
 * `?amount=` pre-fills the amount on the payment page (verified against the live
 * link), `?reference=` tags the payment so it reconciles to the order number.
 */
export const LIPWA_PAYMENT_URL = "https://lipwa.link/10283";

export function buildLipwaUrl(amount: number, reference?: string): string {
  const params = new URLSearchParams();
  const rounded = Math.round(Number(amount));
  if (Number.isFinite(rounded) && rounded > 0) params.set("amount", String(rounded));
  if (reference) params.set("reference", reference);
  const query = params.toString();
  return query ? `${LIPWA_PAYMENT_URL}?${query}` : LIPWA_PAYMENT_URL;
}

export interface OrderItemInput {
  id: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface OrderPayload {
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  deliveryAddress?: string;
  tableNumber?: string;
  orderType?: string;
  paymentMethod?: string;
  preferredDate?: string;
  preferredTime?: string;
  specialInstructions?: string;
  mpesaConfirmationCode?: string;
  mpesaAmountPaid?: number | null;
  mpesaPaymentDate?: string;
  mpesaPaymentTime?: string;
  mpesaPaid?: boolean;
  items?: OrderItemInput[];
}

export interface OrderOutcome {
  success: boolean;
  message: string;
  orderNumber?: string;
  grandTotal?: number;
  whatsappUrl?: string;
  /** `mailto:` fallback that carries the whole order to the café's inbox. */
  emailLink?: string;
  /** Pre-filled Lipwa (M-PESA) payment page for this order, when M-PESA is chosen. */
  lipwaUrl?: string;
  delivery?: "server" | "whatsapp";
}

export interface StoredOrder extends OrderOutcome {
  id: string;
  payload: OrderPayload;
  items: OrderItemInput[];
  submittedAt: string;
  status: "awaiting_whatsapp" | "submitted_to_server";
}

export function sanitize(value: string | null | undefined): string {
  if (!value) return "";
  return value.replace(/[<>]/g, "").trim();
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SC-${timestamp}-${random}`;
}

export function submittedAtLabel(date = new Date()): string {
  try {
    return date.toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi",
      dateStyle: "full",
      timeStyle: "short",
    });
  } catch {
    return date.toLocaleString();
  }
}

/** Plain-text order, used for both WhatsApp and email. */
export function buildOrderText(
  payload: OrderPayload,
  items: OrderItemInput[],
  orderNumber: string,
  grandTotal: number,
  submittedAt: string,
): string {
  const itemLines = items
    .map((item) => `  - ${item.name} x${item.quantity} = KSh ${item.subtotal}`)
    .join("\n");

  return (
    `NEW ORDER — SPANISH CAFE\n` +
    `Order number: ${orderNumber}\n` +
    `Placed: ${submittedAt}\n\n` +
    `CUSTOMER\n` +
    `Name: ${sanitize(payload.customerName) || "-"}\n` +
    `Phone: ${sanitize(payload.customerPhone) || "-"}\n` +
    (payload.customerEmail ? `Email: ${sanitize(payload.customerEmail)}\n` : "") +
    `Order type: ${sanitize(payload.orderType).replace("_", " ")}\n` +
    (payload.tableNumber ? `Table: ${sanitize(payload.tableNumber)}\n` : "") +
    (payload.deliveryAddress ? `Delivery address: ${sanitize(payload.deliveryAddress)}\n` : "") +
    `\nITEMS\n${itemLines}\n\n` +
    `TOTAL: KSh ${grandTotal}\n\n` +
    `PAYMENT\n` +
    `Method: ${sanitize(payload.paymentMethod).toUpperCase()}\n` +
    (payload.paymentMethod === "mpesa" && payload.mpesaConfirmationCode
      ? `M-PESA code: ${sanitize(payload.mpesaConfirmationCode)}\n`
      : "") +
    (payload.specialInstructions ? `\nNOTES\n${sanitize(payload.specialInstructions)}\n` : "")
  );
}

export function buildWhatsAppUrl(
  payload: OrderPayload,
  items: OrderItemInput[],
  orderNumber: string,
  grandTotal: number,
  submittedAt: string,
): string {
  const text = buildOrderText(payload, items, orderNumber, grandTotal, submittedAt);
  return `https://wa.me/${CAFE_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Fallback for when the automatic email cannot be sent: opens the customer's mail app. */
export function buildOrderMailtoUrl(
  payload: OrderPayload,
  items: OrderItemInput[],
  orderNumber: string,
  grandTotal: number,
  submittedAt: string,
): string {
  const subject = `New order ${orderNumber} — KSh ${grandTotal} — SPANISH CAFE`;
  const body = buildOrderText(payload, items, orderNumber, grandTotal, submittedAt);
  return `mailto:${ORDER_NOTIFY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface EmailOutcome {
  ok: boolean;
  message: string;
}

/**
 * Sends the order to the café's inbox through FormSubmit. Never throws — the
 * UI shows the outcome and offers the mailto fallback.
 */
export async function emailOrder(
  payload: OrderPayload,
  items: OrderItemInput[],
  orderNumber: string,
  grandTotal: number,
  submittedAt: string,
): Promise<EmailOutcome> {
  const fields: Record<string, string> = {
    _subject: `New order ${orderNumber} — KSh ${grandTotal} — SPANISH CAFE`,
    _template: "table",
    _captcha: "false",
    "Order number": orderNumber,
    "Placed": submittedAt,
    "Customer name": sanitize(payload.customerName),
    "Customer phone": sanitize(payload.customerPhone),
    "Customer email": sanitize(payload.customerEmail),
    "Order type": sanitize(payload.orderType).replace("_", " "),
    "Table": sanitize(payload.tableNumber),
    "Delivery address": sanitize(payload.deliveryAddress),
    "Items": items.map((item) => `${item.name} x${item.quantity} = KSh ${item.subtotal}`).join(" | "),
    "Total (KSh)": String(grandTotal),
    "Payment method": sanitize(payload.paymentMethod).toUpperCase(),
    "M-PESA code": sanitize(payload.mpesaConfirmationCode),
    "Notes": sanitize(payload.specialInstructions),
    "Full order": buildOrderText(payload, items, orderNumber, grandTotal, submittedAt),
  };

  // One retry: mobile connections drop the first request often enough to matter.
  const first = await postOrderEmail(fields);
  if (first.ok) return first;
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const second = await postOrderEmail(fields);
  return second.ok ? second : { ...second, message: first.message || second.message };
}

async function postOrderEmail(fields: Record<string, string>): Promise<EmailOutcome> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(ORDER_EMAIL_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
      signal: controller.signal,
    });
    const raw = await res.text();
    let parsed: { success?: boolean | string; message?: string } | null = null;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = null;
    }
    const accepted = parsed?.success === true || parsed?.success === "true";
    if (accepted) return { ok: true, message: `Order emailed to ${ORDER_NOTIFY_EMAIL}.` };
    return {
      ok: false,
      message: parsed?.message || "The email service did not confirm delivery.",
    };
  } catch {
    return { ok: false, message: "Could not reach the email service." };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Validates and completes an order in the browser (static hosting mode).
 * Mirrors the rules enforced by the server route.
 */
export function createOrderLocally(payload: OrderPayload): OrderOutcome {
  const customerName = sanitize(payload.customerName);
  const customerPhone = sanitize(payload.customerPhone);
  const orderType = sanitize(payload.orderType);
  const paymentMethod = sanitize(payload.paymentMethod);

  if (!customerName) return { success: false, message: "Customer name is required." };
  if (!customerPhone) return { success: false, message: "Phone number is required." };
  if (!orderType || !["eat_in", "take_away", "delivery"].includes(orderType)) {
    return { success: false, message: "Valid order type is required." };
  }
  if (!paymentMethod || !["cash", "card", "mpesa"].includes(paymentMethod)) {
    return { success: false, message: "Valid payment method is required." };
  }
  if (orderType === "delivery" && !sanitize(payload.deliveryAddress)) {
    return { success: false, message: "Delivery address is required for delivery orders." };
  }
  if (paymentMethod === "mpesa") {
    if (!payload.mpesaPaid) return { success: false, message: "Please confirm that you have made the M-PESA payment." };
    if (!sanitize(payload.mpesaConfirmationCode)) {
      return { success: false, message: "M-PESA confirmation code is required." };
    }
  }

  const rawItems = payload.items ?? [];
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return { success: false, message: "Please select at least one food item." };
  }

  const items: OrderItemInput[] = [];
  let grandTotal = 0;

  for (const item of rawItems) {
    if (!item?.id || !item?.name || typeof item.price !== "number" || typeof item.quantity !== "number") {
      return { success: false, message: "Invalid item data." };
    }
    if (item.quantity < 1 || item.quantity > 100) {
      return { success: false, message: `Invalid quantity for ${item.name}.` };
    }
    const subtotal = item.price * item.quantity;
    items.push({ id: sanitize(item.id), name: sanitize(item.name), price: item.price, quantity: item.quantity, subtotal });
    grandTotal += subtotal;
  }

  const orderNumber = generateOrderNumber();
  const submittedAt = submittedAtLabel();
  const whatsappUrl = buildWhatsAppUrl(payload, items, orderNumber, grandTotal, submittedAt);
  const emailLink = buildOrderMailtoUrl(payload, items, orderNumber, grandTotal, submittedAt);
  const lipwaUrl = paymentMethod === "mpesa" ? buildLipwaUrl(grandTotal, orderNumber) : undefined;

  saveOrderLocally({
    success: true,
    message: "Order created — send it to the café on WhatsApp to confirm.",
    orderNumber,
    grandTotal,
    whatsappUrl,
    emailLink,
    lipwaUrl,
    delivery: "whatsapp",
    id: orderNumber,
    payload,
    items,
    submittedAt,
    status: "awaiting_whatsapp",
  });

  return {
    success: true,
    message: "Order created — send it to the café on WhatsApp to confirm.",
    orderNumber,
    grandTotal,
    whatsappUrl,
    emailLink,
    lipwaUrl,
    delivery: "whatsapp",
  };
}

export function saveOrderLocally(order: StoredOrder): void {
  if (typeof window === "undefined") return;
  try {
    const existing = readStoredOrders();
    const next = [order, ...existing].slice(0, 50);
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be disabled (private mode); ordering still works via WhatsApp.
  }
}

export function readStoredOrders(): StoredOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredOrder[]) : [];
  } catch {
    return [];
  }
}
