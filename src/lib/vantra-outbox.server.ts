import { z } from "zod";
import { buildVantraPayload, type VantraStatus } from "./vantra-model";
type Client = Awaited<typeof import("@/integrations/supabase/client.server")>["supabaseAdmin"];
const texts = z.record(z.string(), z.unknown()).catch({}).transform(value => Object.fromEntries(Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === "string")));
const items = z.array(z.object({ id: z.string(), title: z.string().optional() })).catch([]);
const parts = z.array(z.object({ role: z.string(), amount: z.number() })).nullable().catch(null);
/**
 * Queues one sale notice per order and status. The gateway only supplies the charge ID and the
 * verified status; everything Vantra receives comes from the saved order, so swapping gateways changes nothing here.
 */
export async function enqueueVantra(client: Client, orderId: string, status: Exclude<VantraStatus, "refunded">) {
  const { data: order, error } = await client.from("pix_orders")
    .select("id,charge_id,amount,items,customer,email,status,paid_at,payment_verified_at,purchase_role,offer_index,parent_transaction_id,campaign_params,vantra_items,vantra_enabled")
    .eq("id", orderId).maybeSingle();
  if (error) throw error;
  if (!order?.vantra_enabled || !order.charge_id) return false;
  const paid = order.status === "pago" && Boolean(order.payment_verified_at);
  // Only a payment the gateway confirmed to the server is reported as paid, and a paid order is never cancelled.
  if (status === "paid" ? !paid : status === "cancelled" && paid) return false;
  const payload = buildVantraPayload({
    id: order.id, transactionId: order.charge_id, amount: order.amount, paidAt: order.paid_at,
    role: order.purchase_role, offerIndex: order.offer_index, parentTransactionId: order.parent_transaction_id,
    items: items.parse(order.items), parts: parts.parse(order.vantra_items),
    customer: texts.parse(order.customer), email: order.email, campaign: texts.parse(order.campaign_params),
  }, status);
  const { error: saved } = await client.from("vantra_deliveries")
    .upsert({ order_id: order.id, transaction_id: order.charge_id, status, payload }, { onConflict: "order_id,status", ignoreDuplicates: true });
  if (saved) throw saved;
  return true;
}
