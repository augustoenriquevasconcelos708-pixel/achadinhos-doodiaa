import { UPSELL_BIKE_ID, UPSELL_OFFER_ID, DOWNSELL_BIKE_ID, DOWNSELL_BOX_ID, DOWNSELL_JBL_ID, DOWNSELL_JBL_FINAL_ID, orderBumps } from "@/data/products";
export type VantraRole = "front" | "order_bump" | "upsell" | "downsell" | "additional";
export type VantraStatus = "pending" | "paid" | "refunded" | "cancelled";
/** Role comes from the catalog ID, never the price. A main product is "front"; with an earlier paid main order it is an extra purchase. */
export function purchaseMetadata(items: readonly { id: string }[], hasPaidParent = false): { role: VantraRole; offerIndex?: number } {
  const id = items.find(item => !orderBumps.some(bump => bump.id === item.id))?.id ?? items[0]?.id ?? "";
  if (id === UPSELL_BIKE_ID) return { role: "upsell", offerIndex: 1 };
  if (id === UPSELL_OFFER_ID) return { role: "upsell", offerIndex: 2 };
  if ([DOWNSELL_BIKE_ID, DOWNSELL_BOX_ID, DOWNSELL_JBL_ID, DOWNSELL_JBL_FINAL_ID].includes(id)) return { role: "downsell", offerIndex: id === DOWNSELL_BIKE_ID ? 1 : id === DOWNSELL_BOX_ID ? 2 : 3 };
  if (items.every(item => orderBumps.some(bump => bump.id === item.id)) && items.length) return { role: "order_bump" };
  return { role: hasPaidParent ? "additional" : "front" };
}
const VANTRA_ROLES: readonly string[] = ["front", "order_bump", "upsell", "downsell", "additional"];
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ttclid"] as const;
export type VantraOrder = {
  id: string; transactionId: string; amount: number; paidAt: string | null;
  role: string | null; offerIndex: number | null; parentTransactionId: string | null;
  items: readonly { id: string; title?: string | undefined }[];
  parts: readonly { role: string; amount: number }[] | null;
  customer: Record<string, string>; email: string | null; campaign: Record<string, string>;
};
/** The one sale notice Vantra receives, whatever gateway created the Pix. Amounts are decimal, the ID is the gateway's own. */
export function buildVantraPayload(order: VantraOrder, status: VantraStatus) {
  const amount = Math.round(order.amount * 100) / 100;
  const main = order.items.find(item => !orderBumps.some(bump => bump.id === item.id)) ?? order.items[0];
  const parts = order.parts ?? [];
  const partsMatch = parts.length > 1 && Math.round(parts.reduce((sum, part) => sum + part.amount, 0) * 100) === Math.round(amount * 100);
  const email = order.email || order.customer["email"] || "";
  const phone = order.customer["telefone"] || "";
  const campaign = Object.fromEntries(CAMPAIGN_KEYS.map(key => [key, order.campaign[key] || order.customer[key] || ""] as const).filter(([, value]) => value));
  return {
    schema: "vantra.checkout.v1",
    event_id: `${order.id}:${status}`,
    transaction_id: order.transactionId,
    status, amount, currency: "BRL",
    ...(status === "paid" && order.paidAt ? { paid_at: new Date(order.paidAt).toISOString() } : {}),
    purchase_role: order.role && VANTRA_ROLES.includes(order.role) ? order.role : "front",
    ...(order.offerIndex ? { offer_index: order.offerIndex } : {}),
    ...(order.parentTransactionId ? { parent_transaction_id: order.parentTransactionId } : {}),
    ...(partsMatch ? { items: parts.map(part => ({ role: part.role, amount: part.amount })) } : {}),
    ...(main ? { product_id: main.id, product_name: main.title ?? main.id } : {}),
    customer: { ...(email ? { email } : {}), ...(phone ? { phone } : {}) },
    ...campaign,
  };
}
export function consolidatedVantraItems(items: readonly { id: string; price: number; quantity: number }[], shippingFee: number, bumpIds = orderBumps.map(bump => bump.id)) {
  if (!items.some(item => bumpIds.includes(item.id)) || items.every(item => bumpIds.includes(item.id))) return null;
  const parts = items.map(item => ({ role: bumpIds.includes(item.id) ? "order_bump" : "front", amount: Math.round(item.price * item.quantity * 100) / 100 }));
  const main = parts.find(part => part.role === "front");
  if (main) main.amount = Math.round((main.amount + shippingFee) * 100) / 100;
  return parts;
}
export function vantraRetryMs(attempt: number) { return Math.min(60 * 60_000, 30_000 * 2 ** Math.min(Math.max(attempt - 1, 0), 7)); }
/** Vantra's sales endpoint answers in ~2.1s; a tighter cap aborted every request and silently blocked the queue. */
export const vantraDeliveryTimeoutMs = 15_000;
export function campaignDestination(path: string, search: string) {
  return `${path}${search && !search.startsWith("?") ? "?" : ""}${search}`;
}
export function offerCheckoutDestination(search: string) {
  const params = new URLSearchParams(search);
  params.set("origem", "oferta");
  return campaignDestination("/checkout", `?${params.toString()}`);
}