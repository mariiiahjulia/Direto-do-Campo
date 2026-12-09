import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Search, X, MessageCircle, SearchX } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SEO } from '../components/SEO';
import { Breadcrumb } from '../components/Breadcrumb';
import { products, type Product } from '../data/products';
import { categoryLabels, whatsappLink } from '../config';

type Category = 'all' | Product['category'];

const heroImage = new URL('../../imagens/Banner3.jpg', import.meta.url).href;
const serif = { fontFamily: "'Playfair Display', serif" };

const estimatedTitleLines = (name: string) => Math.ceil(name.length / 30);

const normalize = (str: string) =>
  str.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const categoryOrder: Product['category'][] = ['queijos', 'doces', 'combos'];

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'Todos' },
  ...categoryOrder.map((c) => ({ value: c, label: categoryLabels[c] })),
];

const isCategory = (v: string | null): v is Category =>
  categories.some((c) => c.value === v);

function ProductGrid({ items, showCategory = true }: { items: Product[]; showCategory?: boolean }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} showCategory={showCategory} />
      ))}
    </div>
  );
}

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const param = searchParams.get('categoria');
  const categoryFilter: Category = isCategory(param) ? param : 'all';

  const setCategory = (value: Category) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete('categoria');
    else next.set('categoria', value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const words = normalize(searchQuery).split(/\s+/).filter(Boolean);
    return products
      .filter((product) => {
        const haystack = normalize(`${product.name} ${product.description} ${product.ingredients.join(' ')}`);
        const matchesSearch = words.every((word) => haystack.includes(word));
        const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => estimatedTitleLines(a.name) - estimatedTitleLines(b.name));
  }, [searchQuery, categoryFilter]);

  // Em "Todos" os produtos aparecem separados por categoria
  const groups = categoryOrder
    .map((c) => ({ category: c, items: filtered.filter((p) => p.category === c) }))
    .filter((g) => g.items.length > 0);
  const showGrouped = categoryFilter === 'all' && groups.length > 1;

  const countFor = (value: Category) =>
    value === 'all' ? products.length : products.filter((p) => p.category === value).length;

  const clearFilters = () => {
    setSearchQuery('');
    setCategory('all');
  };

  return (
    <div style={{ backgroundColor: '#F7F3E9' }}>
      <SEO
        title="Produtos"
        description="Explore nossa linha completa de queijos e doces artesanais. Produtos frescos e naturais, feitos com amor."
      />

      {/* Cabeçalho */}
      <section
        className="relative pt-32 pb-24 md:pb-28 text-white"
        style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center 65%' }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(30,18,6,0.55) 0%, rgba(30,18,6,0.72) 100%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Produtos' }]} light />
          <div className="text-center animate-fade-up">
            <p className="text-xs uppercase tracking-[0.25em] mb-4 font-semibold" style={{ color: '#8FD6A6' }}>
              Feitos com amor na fazenda
            </p>
            <h1 className="text-5xl md:text-6xl mb-5" style={serif}>
              Nossos Produtos
            </h1>
            <p className="max-w-xl mx-auto text-base md:text-lg" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Explore nossa linha completa de queijos e doces artesanais
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        {/* Busca e filtros */}
        <div
          className="sticky top-24 z-30 -mt-10 mb-10 bg-white/95 backdrop-blur rounded-2xl p-3 sm:p-4"
          style={{ boxShadow: '0 12px 32px rgba(74,46,31,0.12)' }}
        >
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                size={18}
                style={{ color: '#a08060' }}
              />
              <input
                type="search"
                placeholder="Buscar por nome ou ingrediente..."
                aria-label="Buscar produtos"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-[30px] text-sm outline-none focus:border-[#2F6F4F] transition-colors [&::-webkit-search-cancel-button]:hidden"
                style={{ border: '1.5px solid #e8dece', backgroundColor: '#F7F3E9', color: '#4A2E1F' }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#EDE6D6]"
                  aria-label="Limpar busca"
                  style={{ color: '#8a6a55' }}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div
              className="grid grid-cols-4 md:flex gap-1 p-1 rounded-[30px]"
              style={{ backgroundColor: '#F7F3E9' }}
              role="group"
              aria-label="Filtrar por categoria"
            >
              {categories.map((cat) => {
                const active = categoryFilter === cat.value;
                return (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(cat.value)}
                    aria-pressed={active}
                    className="inline-flex items-center justify-center gap-1.5 px-2 md:px-4 py-2 rounded-[30px] text-[13px] md:text-sm font-medium transition-all"
                    style={{
                      backgroundColor: active ? '#2F6F4F' : 'transparent',
                      color: active ? '#ffffff' : '#4A2E1F',
                      boxShadow: active ? '0 4px 12px rgba(47,111,79,0.25)' : 'none',
                    }}
                  >
                    {cat.label}
                    <span
                      className="hidden sm:inline text-[11px] min-w-5 px-1.5 rounded-full"
                      style={{
                        backgroundColor: active ? 'rgba(255,255,255,0.2)' : '#EDE6D6',
                        color: active ? '#ffffff' : '#8a6a55',
                      }}
                    >
                      {countFor(cat.value)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Resultado */}
        {searchQuery && filtered.length > 0 && (
          <p className="mb-6 text-sm" style={{ color: '#8a6a55' }} aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'produto encontrado' : 'produtos encontrados'} para{' '}
            <strong style={{ color: '#4A2E1F' }}>“{searchQuery}”</strong>
          </p>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white rounded-3xl" style={{ boxShadow: '0 4px 16px rgba(74,46,31,0.07)' }}>
            <span
              className="inline-flex w-16 h-16 rounded-full items-center justify-center mb-5"
              style={{ backgroundColor: 'rgba(199,106,58,0.12)', color: '#C76A3A' }}
            >
              <SearchX size={28} />
            </span>
            <p className="text-2xl mb-2" style={{ ...serif, color: '#4A2E1F' }}>
              Nenhum produto encontrado
            </p>
            <p className="text-sm mb-6" style={{ color: '#8a6a55' }}>
              Tente outra palavra ou veja todas as categorias.
            </p>
            <button
              onClick={clearFilters}
              className="text-sm font-semibold px-6 py-2.5 rounded-[30px] text-white bg-[#2F6F4F] hover:bg-[#245a3f] transition-colors"
            >
              Limpar filtros
            </button>
          </div>
        ) : showGrouped ? (
          <div className="space-y-16">
            {groups.map(({ category, items }) => (
              <section key={category} aria-labelledby={`cat-${category}`}>
                <div className="flex items-end justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <h2 id={`cat-${category}`} className="text-3xl md:text-4xl" style={{ ...serif, color: '#4A2E1F' }}>
                      {categoryLabels[category]}
                    </h2>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: 'rgba(47,111,79,0.1)', color: '#2F6F4F' }}
                    >
                      {items.length}
                    </span>
                  </div>
                  {!searchQuery && (
                    <button
                      onClick={() => {
                        setCategory(category);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-sm font-semibold hover:underline flex-shrink-0"
                      style={{ color: '#2F6F4F' }}
                    >
                      Ver só {categoryLabels[category].toLowerCase()}
                    </button>
                  )}
                </div>
                <ProductGrid items={items} showCategory={false} />
              </section>
            ))}
          </div>
        ) : (
          <ProductGrid items={filtered} showCategory={categoryFilter === 'all'} />
        )}

        {/* Convite */}
        <div
          className="mt-20 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
          style={{ backgroundColor: '#EDE6D6' }}
        >
          <div>
            <h2 className="text-2xl md:text-3xl mb-2" style={{ ...serif, color: '#4A2E1F' }}>
              Gostou de algum produto?
            </h2>
            <p className="text-sm md:text-base" style={{ color: '#7a5c48' }}>
              Consulte valores e faça sua encomenda pelo WhatsApp.
            </p>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-7 py-3.5 rounded-[30px] font-semibold transition-colors shadow-lg"
          >
            <MessageCircle size={19} />
            Encomendar pelo WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
