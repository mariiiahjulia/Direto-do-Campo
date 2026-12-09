import { Link } from 'react-router';
import type { Product } from '../data/products';
import { categoryLabels } from '../config';
import { ShoppingBasket } from 'lucide-react';
import { useAddToCart } from '../cart/useAddToCart';

interface ProductCardProps {
  product: Product;
  showCategory?: boolean;
}

export function ProductCard({ product, showCategory = true }: ProductCardProps) {
  const href = `/produto/${product.id}`;
  const addToCart = useAddToCart();
  return (
    <article
      className="bg-white rounded-2xl overflow-hidden group flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
      style={{ boxShadow: '0 6px 20px rgba(74,46,31,0.09)' }}
    >
      <Link to={href} className="block relative overflow-hidden" tabIndex={-1} aria-hidden="true">
        <div className="aspect-square overflow-hidden" style={{ backgroundColor: '#EDE6D6' }}>
          <img
            src={product.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        {showCategory && (
        <span
          className="absolute top-3 left-3 text-[10px] sm:text-xs uppercase tracking-wide font-semibold px-2.5 py-1 rounded-full bg-white/90"
          style={{ color: '#2F6F4F' }}
        >
          {categoryLabels[product.category]}
        </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <h3
          className="text-sm sm:text-base mb-1 line-clamp-2 leading-snug min-h-10 sm:min-h-11"
          style={{ fontFamily: "'Playfair Display', serif", color: '#4A2E1F' }}
        >
          <Link to={href} className="hover:text-[#2F6F4F] transition-colors">
            {product.name}
          </Link>
        </h3>

        <p className="text-xs sm:text-sm mb-4 line-clamp-2" style={{ color: '#8a6a55' }}>
          {product.description}
        </p>

        <div className="mt-auto flex gap-2">
          <Link
            to={href}
            className="flex-1 min-w-0 block bg-[#2F6F4F] hover:bg-[#245a3f] text-white text-center text-xs sm:text-sm px-2 sm:px-3 py-2.5 whitespace-nowrap rounded-[30px] transition-colors font-medium"
            aria-label={`Ver detalhes de ${product.name}`}
          >
            Ver Detalhes
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="flex-shrink-0 w-9 sm:w-11 rounded-full flex items-center justify-center transition-colors border-[1.5px] border-[#2F6F4F] text-[#2F6F4F] hover:bg-[#2F6F4F] hover:text-white"
            aria-label={`Adicionar ${product.name} ao pedido`}
            title="Adicionar ao pedido"
          >
            <ShoppingBasket size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
