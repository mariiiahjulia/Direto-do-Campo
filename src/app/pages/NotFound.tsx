import { Link } from 'react-router';
import { Home, ShoppingBasket } from 'lucide-react';
import { SEO } from '../components/SEO';

export function NotFound() {
  return (
    <div className="min-h-screen pt-32 pb-16 flex items-center justify-center" style={{ backgroundColor: '#F7F3E9' }}>
      <SEO title="Página não encontrada" />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-8xl md:text-9xl mb-4" style={{ fontFamily: "'Playfair Display', serif", color: '#C76A3A' }}>
          404
        </p>
        <h1 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'Playfair Display', serif", color: '#4A2E1F' }}>
          Página não encontrada
        </h1>
        <p className="text-lg mb-8" style={{ color: '#7a5c48' }}>
          Parece que essa página saiu para o campo e não voltou. Que tal ver nossos produtos?
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-[#2F6F4F] hover:bg-[#245a3f] text-white px-7 py-3 rounded-[30px] font-semibold transition-colors"
          >
            <Home size={18} />
            Página inicial
          </Link>
          <Link
            to="/produtos"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EDE6D6] px-7 py-3 rounded-[30px] font-semibold transition-colors"
            style={{ color: '#4A2E1F', border: '1.5px solid #e8dece' }}
          >
            <ShoppingBasket size={18} />
            Ver produtos
          </Link>
        </div>
      </div>
    </div>
  );
}
