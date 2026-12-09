import { toast } from 'sonner';
import { useCart } from './CartContext';
import type { Product } from '../data/products';

/** Adiciona ao pedido e mostra um aviso com atalho para abrir o carrinho */
export function useAddToCart() {
  const { add, open } = useCart();
  return (product: Product, qty = 1) => {
    add(product.id, qty);
    toast.success(qty > 1 ? `${qty}x ${product.name}` : product.name, {
      description: 'Adicionado ao seu pedido',
      action: { label: 'Ver pedido', onClick: open },
      duration: 3000,
    });
  };
}
