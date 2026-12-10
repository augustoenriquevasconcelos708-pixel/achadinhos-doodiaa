import mat from "@/assets/checkout-extras/tapete.webp.asset.json";
import bottle from "@/assets/checkout-extras/garrafa.webp.asset.json";
import bands from "@/assets/checkout-extras/faixas.webp.asset.json";
import towel from "@/assets/checkout-extras/toalha.webp.asset.json";

export const treadmillExtras = [
  { id: "order-bump-tapete-esteira", productId: "tapete-esteira", title: "Tapete de proteção para esteira", description: "Ajuda a proteger o piso e reduzir a vibração durante a caminhada.", originalPrice: 129.9, price: 79.9, image: mat.url, onlyForProductId: "ref-20455" },
  { id: "order-bump-garrafa-termica", productId: "garrafa-termica", title: "Garrafa térmica esportiva 750 ml", description: "Mantenha sua bebida por perto e hidrate-se durante o treino.", originalPrice: 69.9, price: 39.9, image: bottle.url, onlyForProductId: "ref-20455" },
  { id: "order-bump-faixas-resistencia", productId: "faixas-resistencia", title: "Kit com 3 faixas elásticas de resistência", description: "Três intensidades para complementar seus exercícios em casa.", originalPrice: 59.9, price: 34.9, image: bands.url, onlyForProductId: "ref-20455" },
  { id: "order-bump-toalha-microfibra", productId: "toalha-microfibra", title: "Toalha esportiva de microfibra", description: "Leve, macia e de secagem rápida para acompanhar o treino.", originalPrice: 39.9, price: 24.9, image: towel.url, onlyForProductId: "ref-20455" },
];