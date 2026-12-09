import { Link, useLocation } from 'react-router';
import { Menu, X, MessageCircle, ShoppingBasket } from 'lucide-react';
import { useEffect, useState } from 'react';
import { whatsappLink } from '../config';
import { useCart } from '../cart/CartContext';

function CartButton({ compact = false }: { compact?: boolean }) {
  const { count, open } = useCart();
  const [bump, setBump] = useState(false);
  useEffect(() => {
    if (count === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [count]);

  const badge = count > 0 && (
    <span
      className={`absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full text-[11px] font-bold flex items-center justify-center text-white ${bump ? 'animate-bump' : ''}`}
      style={{ backgroundColor: '#C76A3A', boxShadow: '0 0 0 2px #fff' }}
    >
      {count > 99 ? '99+' : count}
    </span>
  );

  return compact ? (
    <button
      onClick={open}
      className="relative p-2"
      style={{ color: '#4A2E1F' }}
      aria-label={`Abrir meu pedido (${count} ${count === 1 ? 'item' : 'itens'})`}
    >
      <ShoppingBasket size={25} />
      {badge}
    </button>
  ) : (
    <button
      onClick={open}
      className="relative inline-flex items-center gap-2 bg-[#2F6F4F] hover:bg-[#245a3f] text-white text-sm font-semibold px-5 py-2.5 rounded-[30px] transition-colors"
      aria-label={`Abrir meu pedido (${count} ${count === 1 ? 'item' : 'itens'})`}
    >
      <ShoppingBasket size={17} />
      Meu pedido
      {badge}
    </button>
  );
}

const navLinks = [
  { path: '/', label: 'Início' },
  { path: '/produtos', label: 'Produtos' },
  { path: '/sobre', label: 'Sobre Nós' },
  { path: '/contato', label: 'Contato' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Fecha o menu ao trocar de página
  useEffect(() => setIsMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) =>
    path === '/'
      ? pathname === '/'
      : pathname.startsWith(path) || (path === '/produtos' && pathname.startsWith('/produto/'));

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300"
      style={{
        borderBottom: '1px solid #e8dece',
        boxShadow: scrolled ? '0 4px 18px rgba(74,46,31,0.10)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3" aria-label="Direto do Campo — página inicial">
            <img src="/Icon.png" alt="" className="w-14 h-14 rounded-full object-cover shadow-md" width={56} height={56} />
            <span className="flex flex-col leading-none">
              <span
                className="text-[1.35rem] md:text-[1.6rem] font-bold tracking-[-0.01em]"
                style={{ fontFamily: "'Playfair Display', serif", color: '#4A2E1F' }}
              >
                Direto do Campo
              </span>
              <span
                className="mt-1.5 text-[9px] md:text-[10px] uppercase tracking-[0.32em] font-semibold"
                style={{ color: '#A8742C' }}
              >
                Produtos caseiros
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className="text-sm font-medium transition-colors relative pb-1 hover:text-[#2F6F4F]"
                style={{ color: isActive(link.path) ? '#2F6F4F' : '#4A2E1F' }}
              >
                {link.label}
                {isActive(link.path) && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ backgroundColor: '#C76A3A' }}
                  />
                )}
              </Link>
            ))}
            <CartButton />
          </nav>

          <div className="md:hidden flex items-center gap-1 -mr-2">
          <CartButton compact />
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2"
            style={{ color: '#4A2E1F' }}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
          </div>
        </div>

        {isMenuOpen && (
          <div id="menu-mobile" className="md:hidden pb-4 pt-2" style={{ borderTop: '1px solid #e8dece' }}>
            <nav className="flex flex-col gap-1" aria-label="Navegação principal">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className="px-4 py-3 rounded-lg text-base font-medium"
                  style={{
                    color: isActive(link.path) ? '#2F6F4F' : '#4A2E1F',
                    backgroundColor: isActive(link.path) ? 'rgba(47,111,79,0.08)' : 'transparent',
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 bg-[#2F6F4F] text-white font-semibold px-5 py-3 rounded-[30px]"
              >
                <MessageCircle size={18} />
                Encomendar pelo WhatsApp
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
