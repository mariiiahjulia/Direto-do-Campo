import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getProductById, type Product } from '../data/products';

export interface CartItem {
  id: string;
  qty: number;
  note: string;
}

export interface CartLine extends CartItem {
  product: Product;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  setNote: (id: string, note: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const STORAGE_KEY = 'direto-do-campo:pedido';
export const MAX_QTY = 99;

const CartContext = createContext<CartContextValue | null>(null);

function loadItems(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((i) => i && typeof i.id === 'string' && getProductById(i.id))
      .map((i) => ({
        id: i.id,
        qty: Math.min(MAX_QTY, Math.max(1, Number(i.qty) || 1)),
        note: typeof i.note === 'string' ? i.note : '',
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadItems);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* armazenamento indisponível (modo privado etc.) */
    }
  }, [items]);

  const add = useCallback((id: string, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i));
      }
      return [...prev, { id, qty: Math.min(MAX_QTY, qty), note: '' }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, qty) } : i)),
    );
  }, []);

  const setNote = useCallback((id: string, note: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, note } : i)));
  }, []);

  const remove = useCallback((id: string) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = items
      .map((i) => ({ ...i, product: getProductById(i.id) }))
      .filter((l): l is CartLine => Boolean(l.product));
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQty,
      setNote,
      remove,
      clear,
    };
  }, [items, isOpen, add, setQty, setNote, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>');
  return ctx;
}

/** Monta o texto do pedido que vai para o WhatsApp */
export function buildOrderMessage(lines: CartLine[], customer: { name: string; notes: string }) {
  const parts = ['Olá! Vim pelo site e gostaria de fazer este pedido:', ''];
  for (const line of lines) {
    parts.push(`• ${line.qty}x ${line.product.name}`);
    if (line.note.trim()) parts.push(`   ↳ ${line.note.trim()}`);
  }
  const total = lines.reduce((sum, l) => sum + l.qty, 0);
  parts.push('', `Total: ${total} ${total === 1 ? 'item' : 'itens'}`);
  if (customer.notes.trim()) parts.push('', `Observações: ${customer.notes.trim()}`);
  if (customer.name.trim()) parts.push('', `Nome: ${customer.name.trim()}`);
  parts.push('', 'Poderia me informar os valores e a disponibilidade? Obrigado(a)!');
  return parts.join('\n');
}
