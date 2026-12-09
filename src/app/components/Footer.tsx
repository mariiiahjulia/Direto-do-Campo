import { Link } from 'react-router';
import { Instagram, MapPin, Phone, MessageCircle, Clock, Leaf, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { ADDRESS, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, WHATSAPP_NUMBER, whatsappLink } from '../config';

const muted = { color: 'rgba(247,243,233,0.72)' };
const serif = { fontFamily: "'Playfair Display', serif" };

const shopLinks = [
  { to: '/produtos', label: 'Todos os produtos' },
  { to: '/produtos?categoria=queijos', label: 'Queijos' },
  { to: '/produtos?categoria=doces', label: 'Doces' },
  { to: '/produtos?categoria=combos', label: 'Combos' },
];

const pageLinks = [
  { to: '/', label: 'Início' },
  { to: '/produtos', label: 'Produtos' },
  { to: '/sobre', label: 'Sobre Nós' },
  { to: '/contato', label: 'Contato' },
];

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-lg font-semibold mb-4" style={serif}>
      {children}
    </h2>
  );
}

function ContactItem({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ backgroundColor: 'rgba(111,191,138,0.14)', color: '#8FD6A6' }}
      >
        {icon}
      </span>
      <span className="pt-1.5">{children}</span>
    </li>
  );
}

export function Footer() {
  return (
    <footer
      className="relative mt-24"
      style={{
        color: '#F7F3E9',
        backgroundColor: '#4A2E1F',
        backgroundImage:
          'radial-gradient(circle at 12% 0%, rgba(199,106,58,0.16), transparent 40%), radial-gradient(circle at 95% 100%, rgba(47,111,79,0.25), transparent 45%)',
      }}
    >
      {/* Onda de transição */}
      <svg
        className="block w-full h-10 md:h-16 -mt-px"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,0 L1440,0 L1440,40 C1200,80 960,56 720,32 C480,8 240,88 0,48 Z" fill="#F7F3E9" />
      </svg>

      <div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 md:pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr] gap-10 lg:gap-12">
            {/* Marca */}
            <div>
              <Link to="/" className="inline-flex items-center gap-3 mb-4">
                <img
                  src="/Icon.png"
                  alt=""
                  width={72}
                  height={72}
                  className="w-18 h-18 rounded-full object-cover ring-2 ring-[#C9A24A]/40 shadow-lg"
                />
                <span className="text-2xl" style={serif}>Direto do Campo</span>
              </Link>
              <p className="text-sm leading-relaxed mb-5 max-w-xs" style={muted}>
                Queijos e doces artesanais frescos, feitos com amor e ingredientes naturais.
              </p>
              <p className="inline-flex items-center gap-2 text-base italic" style={{ ...serif, color: '#F2C4A6' }}>
                <Leaf size={16} style={{ color: '#8FD6A6' }} />
                Direto do Campo para sua casa
              </p>
            </div>

            {/* Produtos */}
            <div>
              <ColumnTitle>Produtos</ColumnTitle>
              <ul className="space-y-2.5 text-sm" style={muted}>
                {shopLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="group inline-flex items-center gap-1 hover:text-white transition-colors">
                      <ChevronRight
                        size={14}
                        className="-ml-1 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                        style={{ color: '#C76A3A' }}
                      />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contato */}
            <div>
              <ColumnTitle>Contato</ColumnTitle>
              <ul className="space-y-3 text-sm" style={muted}>
                <ContactItem icon={<MapPin size={15} />}>{ADDRESS}</ContactItem>
                <ContactItem icon={<Phone size={15} />}>
                  <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-white transition-colors">
                    {PHONE_DISPLAY}
                  </a>
                </ContactItem>
                <ContactItem icon={<Clock size={15} />}>
                  Seg–Sex: 8h às 18h
                  <br />
                  Sábado: 8h às 12h
                </ContactItem>
              </ul>
            </div>

            {/* Encomendas */}
            <div>
              <ColumnTitle>Siga e encomende</ColumnTitle>
              <div className="flex flex-col gap-4 text-sm">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 hover:text-white transition-colors"
                  style={muted}
                >
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(111,191,138,0.14)', color: '#8FD6A6' }}
                  >
                    <Instagram size={15} />
                  </span>
                  {INSTAGRAM_HANDLE}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-5 py-3 rounded-[30px] transition-colors shadow-lg w-full sm:w-fit"
                >
                  <MessageCircle size={17} />
                  Pedir pelo WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Barra inferior */}
          <div
            className="mt-12 pt-6 flex flex-col-reverse md:flex-row items-center justify-between gap-4 text-xs"
            style={{ borderTop: '1px solid rgba(247,243,233,0.12)', color: 'rgba(247,243,233,0.5)' }}
          >
            <p>&copy; {new Date().getFullYear()} Direto do Campo. Todos os direitos reservados.</p>
            <nav aria-label="Rodapé">
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
                {pageLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
