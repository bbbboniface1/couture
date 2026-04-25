import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/products";

const WHATSAPP_DISPLAY_NUMBER = "00223 75 98 86 88";
const WHATSAPP_NUMBER = WHATSAPP_DISPLAY_NUMBER.replace(/\D/g, "").replace(/^00/, "");

export function buildWhatsAppLink(product: Product, selectedSize: string) {
  const message = `Bonjour, je souhaite commander le produit : ${product.name} - Prix: ${formatPrice(product.price)} - Taille: ${selectedSize}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_NUMBER };
