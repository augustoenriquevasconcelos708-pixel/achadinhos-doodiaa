import { test } from "vitest";
import assert from "node:assert/strict";
import { purchaseMetadata, vantraRetryMs, campaignDestination, consolidatedVantraItems, buildVantraPayload } from "./vantra-model";
test("any main product is front; with a paid main order before it, it is an additional purchase", () => {
  assert.deepEqual(purchaseMetadata([{ id:"ref-20455" }]),{ role:"front" });
  assert.deepEqual(purchaseMetadata([{ id:"ref-20449" }]),{ role:"front" });
  assert.deepEqual(purchaseMetadata([{ id:"ref-20449" }], true),{ role:"additional" });
  assert.deepEqual(purchaseMetadata([{ id:"upsell-bicicleta-spinning" }], true),{ role:"upsell", offerIndex:1 });
});
const sale = { id:"order-1", transactionId:"GW_abc-123", amount:47.9, paidAt:"2026-12-10T18:40:00-03:00", role:"front", offerIndex:null, parentTransactionId:null,
  items:[{id:"ref-20455",title:"Esteira"},{id:"garantia-estendida",title:"Garantia"}], parts:[{role:"front",amount:39.9},{role:"order_bump",amount:8}],
  customer:{telefone:"11999990000",ttclid:"STORED"}, email:"a@b.com", campaign:{utm_campaign:"teste_vantra",ttclid:"TESTE_123",utm_medium:"paid",other:"x"} };
test("paid sale notice follows the Vantra contract with the gateway ID untouched and decimal amounts", () => {
  assert.deepEqual(buildVantraPayload(sale,"paid"),{
    schema:"vantra.checkout.v1", event_id:"order-1:paid", transaction_id:"GW_abc-123", status:"paid", amount:47.9, currency:"BRL",
    paid_at:"2026-12-10T21:40:00.000Z", purchase_role:"front", items:[{role:"front",amount:39.9},{role:"order_bump",amount:8}],
    product_id:"ref-20455", product_name:"Esteira", customer:{email:"a@b.com",phone:"11999990000"},
    utm_medium:"paid", utm_campaign:"teste_vantra", ttclid:"TESTE_123",
  });
});
test("pending notice has no payment date; an upsell carries its position and the main payment ID", () => {
  const pending = buildVantraPayload({ ...sale, role:"upsell", offerIndex:1, parentTransactionId:"GW_main", parts:null, campaign:{} },"pending");
  assert.equal(pending.status,"pending"); assert.equal("paid_at" in pending,false); assert.equal("items" in pending,false);
  assert.equal(pending.purchase_role,"upsell"); assert.equal(pending.offer_index,1); assert.equal(pending.parent_transaction_id,"GW_main");
  assert.equal(Reflect.get(pending,"ttclid"),"STORED");
});
test("parts that do not add up to the amount paid are left out instead of sent wrong", () => {
  assert.equal("items" in buildVantraPayload({ ...sale, amount:50 },"paid"),false);
});
test("first and second upsell use correct offer indexes", () => {
  assert.deepEqual(purchaseMetadata([{id:"upsell-bicicleta-spinning"}]),{role:"upsell",offerIndex:1});
  assert.deepEqual(purchaseMetadata([{id:"upsell-partybox-stage-320"}]),{role:"upsell",offerIndex:2});
});
test("downsell remains a separate purchase role", () => {
  assert.deepEqual(purchaseMetadata([{id:"downsell-jbl-charge-6-final"}]),{role:"downsell",offerIndex:3});
});
test("all campaign query bytes survive offer redirects", () => {
  const query="?utm_source=tiktok&utm_medium=paid&utm_campaign=abc&utm_content=a%20b&utm_term=c&ttclid=TESTE_123&x=1&x=2";
  assert.equal(campaignDestination("/upsell2",query),`/upsell2${query}`);
});
test("failed delivery backoff increases and is capped at one hour", () => {
  assert.equal(vantraRetryMs(1),30000); assert.equal(vantraRetryMs(2),60000); assert.equal(vantraRetryMs(10),3600000);
});
test("bump in the same Pix is one sale whose parts equal the decimal total", () => {
  const parts = consolidatedVantraItems([{id:"main",price:39.9,quantity:1},{id:"bump",price:8,quantity:1}],0,["bump"]);
  assert.deepEqual(parts,[{role:"front",amount:39.9},{role:"order_bump",amount:8}]);
  assert.equal(Math.round((parts ?? []).reduce((sum,p)=>sum+p.amount,0)*100)/100,47.9);
});