import { Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { currency } from "@/data/products";
import type { useCheckoutModel } from "./checkout-model";

export function CheckoutOrderBumps({ model }: { model: ReturnType<typeof useCheckoutModel> }) {
  const { checkoutOffers, items, removeItem, addOrderItem } = model;
  return (
    <section aria-labelledby="checkout-extras-title" className="mt-2 bg-background px-4 py-4">
      <h2 id="checkout-extras-title" className="flex items-center gap-2 text-[17px] font-bold">
        <ShoppingBag className="size-5 shrink-0 text-brand" /> Leve junto com desconto
      </h2>
      <p className="mb-3 mt-1 text-xs text-muted-foreground">Só nesta compra. Toque para adicionar ao pedido.</p>
      <div className="space-y-2">
        {checkoutOffers.map((offer) => {
          const selected = items.some((item) => item.id === offer.id);
          const discount = Math.max(0, Math.round((1 - offer.price / offer.originalPrice) * 100));
          const description = offer.description ?? (offer.kind === "warranty"
            ? "Quebrou? A gente troca ou conserta grátis por 12 meses + cobertura contra danos."
            : offer.productId === "ref-20450" ? "Complemente seus treinos com a bicicleta spinning com monitor." : undefined);
          return (
            <Button key={offer.id} type="button" variant="ghost" aria-pressed={selected}
              aria-label={`${selected ? "Remover" : "Adicionar"} ${offer.title}`}
              onClick={() => selected ? removeItem(offer.id) : addOrderItem({ id: offer.id, title: offer.title, image: offer.image, price: offer.price, originalPrice: offer.originalPrice })}
              className={`relative grid h-auto min-h-28 w-full grid-cols-[4rem_minmax(0,1fr)] items-center gap-2.5 whitespace-normal rounded-lg border-2 p-2.5 text-left transition-colors hover:bg-brand-soft/40 ${selected ? "border-brand bg-brand-soft/30" : "border-border bg-background"}`}>
              <img src={offer.image} alt={offer.title} className="size-16 object-contain" draggable={false} />
              <span className="block min-w-0">
                <span className="block pr-7 text-[13px] font-bold leading-snug text-foreground">{offer.title}</span>
                {description && <span className="mt-1 block text-[11px] font-normal leading-relaxed text-muted-foreground">{description}</span>}
                <span className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  {discount > 0 && <span className="text-[10px] font-normal text-muted-foreground line-through">{currency(offer.originalPrice)}</span>}
                  <span className="text-[15px] font-bold text-brand">+ {currency(offer.price)}</span>
                  {discount > 0 && <span className="rounded bg-brand px-1.5 py-0.5 text-[9px] font-bold text-brand-foreground">-{discount}%</span>}
                </span>
              </span>
              <span aria-hidden="true" className={`absolute right-2.5 top-2.5 grid size-6 place-items-center rounded-lg border-2 ${selected ? "border-brand bg-brand text-brand-foreground" : "border-border bg-background"}`}>
                {selected && <Check className="size-4" strokeWidth={3} />}
              </span>
            </Button>
          );
        })}
      </div>
    </section>
  );
}