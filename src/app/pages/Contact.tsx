import type { ReactNode } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Instagram, ArrowUpRight, Leaf } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumb } from '../components/Breadcrumb';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, WHATSAPP_NUMBER, whatsappLink } from '../config';

const heroImage = new URL('../../imagens/Banner3.jpg', import.meta.url).href;
const serif = { fontFamily: "'Playfair Display', serif" };

function InfoCard({
  icon,
  title,
  children,
  href,
  external = false,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span
        className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors group-hover:bg-[#2F6F4F] group-hover:text-white"
        style={{ backgroundColor: 'rgba(47,111,79,0.1)', color: '#2F6F4F' }}
      >
        {icon}
      </span>
      <div className="flex-1">
        <h3 className="text-lg mb-0.5" style={{ ...serif, color: '#4A2E1F' }}>
          {title}
        </h3>
        <div className="text-sm leading-relaxed" style={{ color: '#7a5c48' }}>
          {children}
        </div>
      </div>
      {href && (
        <ArrowUpRight
          size={18}
          className="flex-shrink-0 opacity-40 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          style={{ color: '#2F6F4F' }}
        />
      )}
    </>
  );

  const className =
    'group flex items-start gap-4 bg-white rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5';
  const style = { boxShadow: '0 4px 16px rgba(74,46,31,0.07)' };

  return href ? (
    <a
      href={href}
      className={className}
      style={style}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  ) : (
    <div className={className} style={style}>
      {content}
    </div>
  );
}

export function Contact() {
  return (
    <div style={{ backgroundColor: '#F7F3E9' }}>
      <SEO
        title="Contato"
        description="Entre em contato com a Direto do Campo. Estamos aqui para ajudar com pedidos, dúvidas e informações sobre nossos produtos."
      />

      {/* Cabeçalho */}
      <section
        className="relative pt-32 pb-28 md:pb-32 text-white"
        style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center 65%' }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(30,18,6,0.55) 0%, rgba(30,18,6,0.72) 100%)' }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contato' }]} light />
          <div className="text-center animate-fade-up">
            <p className="text-xs uppercase tracking-[0.25em] mb-4 font-semibold" style={{ color: '#8FD6A6' }}>
              Fale Conosco
            </p>
            <h1 className="text-5xl md:text-6xl mb-5" style={serif}>
              Entre em Contato
            </h1>
            <p className="max-w-xl mx-auto leading-relaxed text-base md:text-lg" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Estamos aqui para ajudar! Entre em contato conosco para tirar dúvidas,
              fazer encomendas ou conhecer mais sobre nossos produtos.
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="relative -mt-16 md:-mt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-6">
          {/* WhatsApp em destaque */}
          <div
            className="relative overflow-hidden rounded-3xl p-8 md:p-12 text-white flex flex-col justify-center"
            style={{ backgroundColor: '#2F6F4F', boxShadow: '0 20px 50px rgba(47,111,79,0.25)' }}
          >
            <Leaf
              size={220}
              className="absolute -bottom-14 -right-10 rotate-[140deg]"
              style={{ color: 'rgba(255,255,255,0.07)' }}
              aria-hidden="true"
            />
            <div className="relative">
              <span
                className="inline-flex w-16 h-16 rounded-2xl items-center justify-center mb-6"
                style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
              >
                <MessageCircle size={32} />
              </span>
              <h2 className="text-3xl md:text-4xl mb-4" style={serif}>
                Atendimento via WhatsApp
              </h2>
              <p className="mb-8 text-base leading-relaxed max-w-md" style={{ color: 'rgba(255,255,255,0.88)' }}>
                Fale conosco diretamente pelo WhatsApp para fazer pedidos ou tirar dúvidas rapidamente!
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-4 rounded-[30px] font-semibold transition-colors shadow-lg w-full sm:w-auto"
              >
                <MessageCircle size={20} />
                Abrir WhatsApp
              </a>
            </div>
          </div>

          {/* Informações */}
          <div className="flex flex-col gap-4">
            <InfoCard icon={<MapPin size={22} />} title="Endereço">
              Fazenda Ouro Verde
              <br />
              Guairaçá - PR
            </InfoCard>

            <InfoCard icon={<Phone size={22} />} title="Telefone" href={`tel:+${WHATSAPP_NUMBER}`}>
              <span className="font-medium" style={{ color: '#2F6F4F' }}>{PHONE_DISPLAY}</span>
            </InfoCard>

            <InfoCard icon={<Clock size={22} />} title="Atendimento">
              <span className="flex gap-2">
                <span>Seg–Sex:</span>
                <span className="font-medium" style={{ color: '#4A2E1F' }}>8h às 18h</span>
              </span>
              <span className="flex gap-2">
                <span>Sábado:</span>
                <span className="font-medium" style={{ color: '#4A2E1F' }}>8h às 12h</span>
              </span>
            </InfoCard>

            <InfoCard icon={<Instagram size={22} />} title="Instagram" href={INSTAGRAM_URL} external>
              <span className="font-medium" style={{ color: '#2F6F4F' }}>{INSTAGRAM_HANDLE}</span>
            </InfoCard>
          </div>
        </div>
      </section>
    </div>
  );
}
