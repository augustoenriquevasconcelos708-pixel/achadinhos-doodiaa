import { test } from "vitest";
import assert from "node:assert/strict";
import { computeAdminOverview, type EventRow, type OrderRow, type SessionRow } from "./admin-overview";

const since = "2026-12-13T03:00:00.000Z";
const until = "2026-12-14T03:00:00.000Z";
const at = "2026-12-13T15:00:00.000Z";
const visit = (id: string): SessionRow => ({
  session_id: id, visitor_id: id, browser: null, attribution: {}, created_at: at, last_seen: at, entry_path: "/produto",
  referrer: null, utm_source: null, utm_campaign: null, utm_content: null, ttclid: null, device: "Android",
  max_stage: "produto", stage_rank: 1, max_scroll: 50, seconds: 30, country: "BR", region: null, city: null, is_bot: false,
});
const action = (session: string, name: string): EventRow => ({ name, session_id: session, created_at: at, path: "/produto", order_id: null, source: "browser" });
const order = (id: string, session: string, paid: boolean): OrderRow => ({
  id, session_id: session, has_pix: true, payment_creation_state: "ready", payment_verified_at: paid ? at : null,
  status: paid ? "pago" : "pending", amount: 89.9, created_at: at, paid_at: paid ? at : null, items: [], customer: {},
});

test("sem pré-sell, o caminho até a compra conta todos os visitantes da loja", () => {
  const overview = computeAdminOverview({
    visitas: [visit("a1234567"), visit("b1234567"), visit("c1234567")],
    acoes: [action("a1234567", "ViewContent"), action("b1234567", "ViewContent"), action("a1234567", "AddToCart"), action("a1234567", "Etapa:checkout_aberto"), action("b1234567", "Etapa:checkout_aberto")],
    list: [order("o1", "a1234567", true), order("o2", "b1234567", false)],
    since, until, excluded: 0,
  });
  assert.deepEqual(overview.funil.map((step) => [step.label, step.value, step.base]), [
    ["Visitaram a loja", 3, 3], ["Viram o produto", 2, 3], ["Foram ao carrinho", 1, 3],
    ["Chegaram ao checkout", 2, 3], ["Geraram Pix", 2, 3], ["Realizaram o pagamento", 1, 3],
  ]);
});

test("pedidos e pagamentos das ações registradas vêm dos pedidos salvos", () => {
  const overview = computeAdminOverview({
    visitas: [visit("a1234567"), visit("b1234567")], acoes: [],
    list: [order("o1", "a1234567", true), order("o2", "b1234567", false)], since, until, excluded: 0,
  });
  const value = (name: string) => overview.acoesLista.find((a) => a.name === name)?.value;
  assert.equal(value("PlaceAnOrder"), 2);
  assert.equal(value("CompletePayment"), 1);
});
