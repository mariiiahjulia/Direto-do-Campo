import { Link } from 'react-router';
import { Leaf, HandHeart, Tractor, MessageCircle, Search, Truck, ArrowRight, ShoppingBasket } from 'lucide-react';
import { useCart } from '../cart/CartContext';
import { ProductCard } from '../components/ProductCard';
import { SEO } from '../components/SEO';
import { getFeaturedProducts, getProductById, products } from '../data/products';
import { whatsappLink } from '../config';

const heroImage = new URL('../../imagens/Banner3.jpg', import.meta.url).href;
const aboutImage = new URL('../../imagens/FamiliaFazenda.jpg', import.meta.url).href;

// Fotos que flutuam na capa (desktop)
const heroShowcase = ['3', '5', '26']
  .map((id) => getProductById(id))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

const highlights = [
  { icon: Tractor, title: 'Da nossa fazenda', text: 'Leite e frutas da própria Fazenda Ouro Verde.' },
  { icon: Leaf, title: 'Sem agrotóxicos', text: 'Ingredientes naturais, colhidos com cuidado.' },
  { icon: HandHeart, title: 'Feito à mão', text: 'Receitas de família, preparadas em pequenos lotes.' },
];

const categories = [
  { value: 'queijos', label: 'Queijos', text: 'Frescos, curados, temperados e recheados' },
  { value: 'doces', label: 'Doces', text: 'Doce de leite, mamão, mel e mais' },
  { value: 'combos', label: 'Combos', text: 'Seleções prontas para presentear' },
] as const;

const steps = [
  { icon: Search, title: 'Escolha', text: 'Navegue pelo catálogo e escolha seus queijos e doces favoritos.' },
  { icon: ShoppingBasket, title: 'Monte seu pedido', text: 'Adicione os produtos, ajuste as quantidades e deixe observações.' },
  { icon: MessageCircle, title: 'Envie pelo WhatsApp', text: 'Seu pedido chega pronto na conversa. Combinamos valores e disponibilidade.' },
  { icon: Truck, title: 'Receba', text: 'Combinamos a retirada ou entrega direto do campo para sua casa.' },
];

const eyebrow = 'text-xs uppercase tracking-[0.2em] mb-3 font-semibold';
const sectionTitle = 'text-3xl md:text-4xl mb-4';
const serif = { fontFamily: "'Playfair Display', serif", color: '#4A2E1F' };

export function Home() {
  const featuredProducts = getFeaturedProducts();
  const { count: cartCount, open: openCart } = useCart();
  const countByCategory = (c: string) => products.filter((p) => p.category === c).length;
  const coverByCategory = (c: string) => products.find((p) => p.category === c)?.image;

  return (
    <div style={{ backgroundColor: '#F7F3E9' }}>
      <SEO
        title="Queijos e doces artesanais"
        description="Queijos e doces artesanais frescos, feitos com amor e ingredientes naturais. Direto do Campo para sua casa."
      />

      {/* Hero */}
      <section className="relative lg:min-h-[92vh] flex items-center overflow-hidden text-white pt-40 lg:pt-20 pb-24">
        {/* Foto da fazenda com zoom lento */}
        <div
          className="absolute inset-0 animate-ken-burns"
          style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center 60%' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(30,18,6,0.85) 0%, rgba(30,18,6,0.62) 45%, rgba(30,18,6,0.25) 100%), linear-gradient(0deg, rgba(30,18,6,0.55) 0%, transparent 35%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
          {/* Texto */}
          <div className="text-center lg:text-left animate-fade-up">
            <p
              className="inline-flex items-center text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold px-4 py-2 rounded-full mb-7 backdrop-blur"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#F3E3B5' }}
            >
              Produtos artesanais da fazenda
            </p>
            <h1
              className="text-[2.6rem] sm:text-6xl lg:text-7xl mb-7 leading-[1.05]"
              style={{ fontFamily: "'Playfair Display', serif", textShadow: '0 4px 30px rgba(0,0,0,0.35)' }}
            >
              Direto do Campo
              <span
                className="block italic mt-1"
                style={{
                  background: 'linear-gradient(90deg, #F3D58A 0%, #E0A458 60%, #F3D58A 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                para sua casa
              </span>
            </h1>
            <p
              className="text-base md:text-xl mb-8 sm:mb-10 max-w-sm sm:max-w-lg mx-auto lg:mx-0 leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.88)' }}
            >
              Queijos e doces artesanais frescos, feitos com amor e ingredientes naturais.
            </p>
            <div className="flex gap-3 justify-center lg:justify-start">
              <Link
                to="/produtos"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#C76A3A] hover:bg-[#A9542C] text-white px-4 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base whitespace-nowrap rounded-[30px] font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Ver Produtos
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/50 text-white px-4 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base whitespace-nowrap rounded-[30px] font-semibold transition-colors"
              >
                <MessageCircle size={18} />
                Fazer encomenda
              </a>
            </div>

            {/* Fotos (celular e tablet) */}
            {heroShowcase.length === 3 && (
              <div className="lg:hidden mt-12 flex justify-center items-center" aria-hidden="true">
                {heroShowcase.map((p, i) => (
                  <Link
                    key={p.id}
                    to={`/produto/${p.id}`}
                    tabIndex={-1}
                    className={`rounded-2xl overflow-hidden border-4 border-white/90 shadow-2xl ${
                      i === 1
                        ? 'w-36 h-36 sm:w-44 sm:h-44 z-10 -mx-4'
                        : i === 0
                          ? 'w-28 h-28 sm:w-36 sm:h-36 -rotate-6 translate-y-3'
                          : 'w-28 h-28 sm:w-36 sm:h-36 rotate-6 translate-y-3'
                    }`}
                  >
                    <img src={p.image} alt="" className="w-full h-full object-cover" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Composição de fotos (desktop) */}
          {heroShowcase.length === 3 && (
            <div className="hidden lg:block relative h-[420px] animate-fade-up" style={{ animationDelay: '0.2s' }} aria-hidden="true">
              <Link
                to={`/produto/${heroShowcase[0].id}`}
                tabIndex={-1}
                className="absolute right-4 top-0 w-60 h-64 rounded-3xl overflow-hidden border-[6px] border-white/90 shadow-2xl rotate-3 transition-transform hover:scale-[1.03]"
              >
                <img src={heroShowcase[0].image} alt="" className="w-full h-full object-cover" />
              </Link>
              <Link
                to={`/produto/${heroShowcase[1].id}`}
                tabIndex={-1}
                className="absolute left-6 top-16 w-56 h-56 rounded-3xl overflow-hidden border-[6px] border-white/90 shadow-2xl -rotate-6 transition-transform hover:scale-[1.03]"
              >
                <img src={heroShowcase[1].image} alt="" className="w-full h-full object-cover" />
              </Link>
              <Link
                to={`/produto/${heroShowcase[2].id}`}
                tabIndex={-1}
                className="absolute right-28 bottom-0 w-52 h-52 rounded-3xl overflow-hidden border-[6px] border-white/90 shadow-2xl rotate-[-2deg] transition-transform hover:scale-[1.03]"
              >
                <img src={heroShowcase[2].image} alt="" className="w-full h-full object-cover" />
              </Link>
            </div>
          )}
        </div>

      </section>

      {/* Diferenciais */}
      <section className="relative z-10 -mt-12 px-4">
        <div
          className="max-w-5xl mx-auto bg-white rounded-2xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x"
          style={{ boxShadow: '0 10px 30px rgba(74,46,31,0.12)', borderColor: '#efe7d8' }}
        >
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4 p-6" style={{ borderColor: '#efe7d8' }}>
              <span className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(47,111,79,0.1)' }}>
                <Icon size={22} style={{ color: '#2F6F4F' }} />
              </span>
              <div>
                <h2 className="text-base font-semibold mb-1" style={serif}>{title}</h2>
                <p className="text-sm leading-relaxed" style={{ color: '#7a5c48' }}>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categorias */}
      <section className="pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className={eyebrow} style={{ color: '#2F6F4F' }}>Explore</p>
            <h2 className={sectionTitle} style={serif}>Nossas Categorias</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.value}
                to={`/produtos?categoria=${cat.value}`}
                className="group relative h-52 sm:h-64 rounded-2xl overflow-hidden text-white"
                style={{ boxShadow: '0 6px 20px rgba(74,46,31,0.12)' }}
              >
                <img
                  src={coverByCategory(cat.value)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(30,18,6,0) 30%, rgba(30,18,6,0.8) 100%)' }} />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-2xl mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{cat.label}</h3>
                  <p className="text-sm text-white/85">{cat.text}</p>
                  <p className="text-xs mt-2 inline-flex items-center gap-1 font-semibold text-white/90">
                    {countByCategory(cat.value)} produtos
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className={eyebrow} style={{ color: '#2F6F4F' }}>Nossos favoritos</p>
            <h2 className={sectionTitle} style={serif}>Produtos em Destaque</h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#7a5c48' }}>
              Conheça nossos produtos mais populares, feitos com ingredientes selecionados e muito amor.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/produtos"
              className="inline-flex items-center gap-2 bg-[#2F6F4F] hover:bg-[#245a3f] text-white px-8 py-3 rounded-[30px] transition-colors font-semibold"
            >
              Ver todos os {products.length} produtos
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Sobre (resumo) */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: '#EDE6D6' }}>
        <Leaf
          size={320}
          className="absolute -right-20 -top-16 rotate-[30deg] pointer-events-none"
          style={{ color: 'rgba(47,111,79,0.06)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[5fr_6fr] gap-14 md:gap-16 items-center">
          {/* Foto */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl"
              style={{ backgroundColor: '#C76A3A', opacity: 0.2 }}
              aria-hidden="true"
            />
            <img
              src={aboutImage}
              alt="Claudineia Elias e família na Fazenda Ouro Verde"
              loading="lazy"
              className="relative w-full aspect-square object-cover rounded-3xl shadow-2xl"
            />
            <div
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0 bg-white rounded-2xl px-5 py-3 shadow-xl whitespace-nowrap"
            >
              <p className="text-lg leading-tight" style={serif}>Claudineia Elias e família</p>
              <p className="text-xs" style={{ color: '#8a6a55' }}>Fundadora · Fazenda Ouro Verde</p>
            </div>
          </div>

          {/* Texto */}
          <div className="text-center md:text-left">
            <p className={eyebrow} style={{ color: '#2F6F4F' }}>Quem faz</p>
            <h2 className="text-3xl md:text-5xl mb-6 leading-tight" style={serif}>
              Feito em família,
              <span className="block italic" style={{ color: '#A8742C' }}>com carinho</span>
            </h2>
            <p className="mb-8 text-base md:text-lg leading-relaxed" style={{ color: '#6b4f3a' }}>
              A Direto do Campo nasceu na fazenda da Claudineia Elias e sua família. Cada queijo e cada doce é
              preparado à mão, com ingredientes colhidos ali mesmo, sem agrotóxicos.
            </p>
            <blockquote
              className="mb-10 rounded-2xl bg-white/70 px-6 py-5 text-left"
              style={{ borderLeft: '4px solid #2F6F4F' }}
            >
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#4A2E1F' }}>
                Um sabor simples, caseiro e verdadeiro, do nosso campo para a sua mesa.
              </p>
            </blockquote>
            <Link
              to="/sobre"
              className="group inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-[30px] transition-colors border-[1.5px] border-[#2F6F4F] text-[#2F6F4F] hover:bg-[#2F6F4F] hover:text-white"
            >
              Conheça nossa história
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Como encomendar */}
      <section className="pt-20 pb-0 px-4 sm:px-6 lg:px-8">
        <div
          className="relative max-w-6xl mx-auto rounded-[2rem] overflow-hidden px-6 py-14 md:px-14 md:py-16 text-white"
          style={{ backgroundColor: '#2F6F4F', boxShadow: '0 24px 60px rgba(47,111,79,0.25)' }}
        >
          <Leaf
            size={260}
            className="absolute -top-16 -left-16 rotate-[-25deg] pointer-events-none"
            style={{ color: 'rgba(255,255,255,0.05)' }}
            aria-hidden="true"
          />
          <Leaf
            size={200}
            className="absolute -bottom-16 -right-10 rotate-[140deg] pointer-events-none"
            style={{ color: 'rgba(255,255,255,0.05)' }}
            aria-hidden="true"
          />

          <div className="relative text-center mb-12">
            <p className={eyebrow} style={{ color: '#8FD6A6' }}>Simples assim</p>
            <h2 className="text-3xl md:text-5xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Como encomendar
            </h2>
            <p className="max-w-xl mx-auto text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Monte seu pedido no site e envie tudo de uma vez pelo WhatsApp.
            </p>
          </div>

          <div className="relative">
            {/* Linha que liga os passos (desktop) */}
            <div
              className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] border-t-2 border-dashed"
              style={{ borderColor: 'rgba(255,255,255,0.25)' }}
              aria-hidden="true"
            />
            <ul className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {steps.map(({ icon: Icon, title, text }) => (
                <li key={title} className="text-center px-2">
                  <span
                    className="relative inline-flex w-16 h-16 rounded-full items-center justify-center mb-5 shadow-lg"
                    style={{ backgroundColor: '#F7F3E9', boxShadow: '0 0 0 8px #2F6F4F, 0 10px 25px rgba(0,0,0,0.2)' }}
                  >
                    <Icon size={26} style={{ color: '#C76A3A' }} />
                  </span>
                  <h3 className="text-xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm leading-relaxed max-w-[16rem] mx-auto" style={{ color: 'rgba(255,255,255,0.78)' }}>
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-12 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/produtos"
              className="group inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F7F3E9] px-8 py-4 rounded-[30px] font-semibold transition-colors shadow-lg"
              style={{ color: '#2F6F4F' }}
            >
              Começar meu pedido
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            {cartCount > 0 && (
              <button
                onClick={openCart}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/50 text-white px-8 py-4 rounded-[30px] font-semibold transition-colors"
              >
                <ShoppingBasket size={18} />
                Ver meu pedido ({cartCount})
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
