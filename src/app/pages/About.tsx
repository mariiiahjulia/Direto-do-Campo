import { Link } from 'react-router';
import { ArrowRight, Leaf, Quote } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumb } from '../components/Breadcrumb';
import { products } from '../data/products';

const heroImage = new URL('../../imagens/Banner3.jpg', import.meta.url).href;
const founderImage = new URL('../../imagens/NeiaFoto.jpg', import.meta.url).href;

const serif = { fontFamily: "'Playfair Display', serif" };
const body = { color: '#6b4f3a' };

// Uma foto de cada categoria, só para decorar o convite final
const showcase = (['queijos', 'doces', 'combos'] as const)
  .map((c) => products.find((p) => p.category === c)?.image)
  .filter(Boolean) as string[];

function Ornament({ color = '#C76A3A' }: { color?: string }) {
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-12" style={{ backgroundColor: color, opacity: 0.5 }} />
      <Leaf size={16} style={{ color }} />
      <span className="h-px w-12" style={{ backgroundColor: color, opacity: 0.5 }} />
    </div>
  );
}

export function About() {
  return (
    <div style={{ backgroundColor: '#F7F3E9' }}>
      <SEO
        title="Sobre Nós"
        description="Conheça a história da Direto do Campo. Produzimos queijos e doces artesanais com amor e qualidade."
      />

      {/* Cabeçalho com foto da fazenda */}
      <section
        className="relative pt-32 pb-28 md:pb-36 text-white"
        style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center 65%' }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(30,18,6,0.55) 0%, rgba(30,18,6,0.72) 100%)' }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Sobre Nós' }]} light />
          <div className="text-center animate-fade-up">
            <p className="text-xs uppercase tracking-[0.25em] mb-4 font-semibold" style={{ color: '#8FD6A6' }}>
              Nossa Trajetória
            </p>
            <h1 className="text-5xl md:text-6xl mb-5" style={serif}>
              Nossa História
            </h1>
            <Ornament color="#F7F3E9" />
            <p className="text-xl md:text-2xl italic mt-5" style={{ ...serif, color: '#F2C4A6' }}>
              Direto do Campo para sua casa!
            </p>
          </div>
        </div>
      </section>

      {/* Quem somos */}
      <section className="relative -mt-16 md:-mt-20 px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-6xl mx-auto bg-white rounded-3xl p-6 sm:p-10 md:p-14 grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 md:gap-14 items-center"
          style={{ boxShadow: '0 20px 50px rgba(74,46,31,0.12)' }}
        >
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl"
              style={{ backgroundColor: '#C76A3A', opacity: 0.18 }}
              aria-hidden="true"
            />
            <img
              src={founderImage}
              alt="Claudineia, fundadora da Direto do Campo"
              className="relative w-full aspect-[4/5] object-cover rounded-2xl shadow-xl"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl mb-6" style={{ ...serif, color: '#4A2E1F' }}>
              Quem Somos
            </h2>
            <p
              className="mb-5 text-base md:text-lg leading-relaxed"
              style={body}
            >
              A Direto do Campo é feita com amor pela Claudineia Elias e sua família. Ela vive em uma linda fazenda com seu marido e seus três filhos, onde tudo começou.
            </p>
            <p className="mb-8 leading-relaxed" style={body}>
              Todos os ingredientes vêm da própria fazenda. As frutas e verduras são colhidas sem agrotóxicos, com muito cuidado e atenção. Tudo é feito com as mãos, com a dedicação que Deus coloca no coração de quem ama o que faz.
            </p>
            <blockquote
              className="relative rounded-xl pl-6 pr-5 py-5 italic leading-relaxed"
              style={{ ...serif, backgroundColor: '#F7F3E9', borderLeft: '4px solid #2F6F4F', color: '#4A2E1F' }}
            >
              <span className="text-lg">
                Aqui na fazenda, o respeito pela natureza e pela vida é tudo. Cada produto que sai da nossa cozinha carrega esse amor e essa benção.
              </span>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Missão */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <div
          className="relative max-w-5xl mx-auto rounded-3xl px-6 py-14 md:px-16 md:py-20 text-center overflow-hidden text-white"
          style={{ backgroundColor: '#2F6F4F' }}
        >
          <Leaf
            size={220}
            className="absolute -top-10 -left-12 rotate-[-25deg]"
            style={{ color: 'rgba(255,255,255,0.06)' }}
            aria-hidden="true"
          />
          <Leaf
            size={180}
            className="absolute -bottom-12 -right-8 rotate-[140deg]"
            style={{ color: 'rgba(255,255,255,0.06)' }}
            aria-hidden="true"
          />
          <div className="relative">
            <Quote size={40} className="mx-auto mb-5" style={{ color: '#F2C4A6' }} aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.25em] mb-3 font-semibold" style={{ color: '#8FD6A6' }}>
              O que nos move
            </p>
            <h2 className="text-3xl md:text-4xl mb-6" style={serif}>
              Nossa Missão
            </h2>
            <p className="text-base md:text-xl max-w-3xl mx-auto leading-relaxed md:leading-loose" style={{ color: '#ffffff' }}>
              Fazer alimentos artesanais com qualidade e carinho, respeitando a natureza e
              agradecendo a Deus por tudo o que Ele nos permite produzir.
              Queremos levar sabor simples, caseiro e verdadeiro para a mesa das famílias.
            </p>
          </div>
        </div>
      </section>

      {/* Convite */}
      <section className="px-4 sm:px-6 lg:px-8 pb-4">
        <div className="max-w-5xl mx-auto text-center">
          {showcase.length > 0 && (
            <div className="flex justify-center items-end -space-x-6 mb-10" aria-hidden="true">
              {showcase.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  className={`object-cover rounded-2xl border-4 border-white shadow-xl ${
                    i === 1 ? 'w-36 h-36 md:w-44 md:h-44 z-10' : 'w-28 h-28 md:w-36 md:h-36'
                  } ${i === 0 ? '-rotate-6' : i === 2 ? 'rotate-6' : ''}`}
                />
              ))}
            </div>
          )}
          <Ornament />
          <h2 className="text-3xl md:text-4xl mt-5 mb-4" style={{ ...serif, color: '#4A2E1F' }}>
            Conheça Nossos Produtos!
          </h2>
          <p className="mb-8 max-w-xl mx-auto text-base md:text-lg" style={{ color: '#7a5c48' }}>
            Experimente a qualidade e o sabor autêntico dos nossos queijos e doces artesanais.
          </p>
          <Link
            to="/produtos"
            className="inline-flex items-center gap-2 bg-[#C76A3A] hover:bg-[#A9542C] text-white px-8 py-4 rounded-[30px] transition-colors font-semibold shadow-lg"
          >
            Ver Produtos
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
