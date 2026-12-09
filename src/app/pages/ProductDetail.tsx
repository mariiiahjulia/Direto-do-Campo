import { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router';
import { MessageCircle, Check, ArrowLeft, Leaf, ChevronLeft, ChevronRight, Sprout, ShoppingBasket } from 'lucide-react';
import { QuantityStepper } from '../components/QuantityStepper';
import { useAddToCart } from '../cart/useAddToCart';
import { ProductCard } from '../components/ProductCard';
import { SEO } from '../components/SEO';
import { Breadcrumb } from '../components/Breadcrumb';
import { getProductById, getRelatedProducts } from '../data/products';
import { categoryLabels, whatsappLink } from '../config';

const serif = { fontFamily: "'Playfair Display', serif", color: '#4A2E1F' };
const cardShadow = { boxShadow: '0 10px 30px rgba(74,46,31,0.08)' };

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const addToCart = useAddToCart();

  // Ao navegar para outro produto (ex.: "Você também pode gostar"), volta para a 1ª foto
  useEffect(() => {
    setSelectedImage(0);
    setQty(1);
  }, [id]);

  if (!product) {
    return <Navigate to="/produtos" replace />;
  }

  const relatedProducts = getRelatedProducts(product.id)
    .sort((a, b) => Math.ceil(a.name.length / 30) - Math.ceil(b.name.length / 30));
  const images = product.images?.length ? product.images : [product.image];
  const current = Math.min(selectedImage, images.length - 1);
  const currentImage = images[current];
  const hasMany = images.length > 1;
  const go = (delta: number) => setSelectedImage((current + delta + images.length) % images.length);
  const whatsappUrl = whatsappLink(`Olá! Vim pelo site e gostaria de encomendar: ${product.name}`);
  const benefits = product.benefits.map((b) => b.replace(/[;.]$/, ''));

  return (
    <div className="min-h-screen pt-28 pb-4" style={{ backgroundColor: '#F7F3E9' }}>
      <SEO title={product.name} description={product.description} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Produtos', to: '/produtos' },
            { label: categoryLabels[product.category], to: `/produtos?categoria=${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-20">
          {/* Fotos */}
          <div className="lg:sticky lg:top-28">
            <div className={`flex flex-col-reverse ${hasMany ? 'sm:flex-row' : ''} gap-3 sm:gap-4`}>
              {hasMany && (
                <div className="flex sm:flex-col gap-3" role="group" aria-label="Fotos do produto">
                  {images.map((image, index) => (
                    <button
                      key={image}
                      onClick={() => setSelectedImage(index)}
                      aria-label={`Ver foto ${index + 1} de ${images.length}`}
                      aria-pressed={current === index}
                      className={`w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                        current === index
                          ? 'border-[#2F6F4F] shadow-md'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={image} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="relative flex-1 aspect-square bg-[#EDE6D6] rounded-3xl overflow-hidden group" style={cardShadow}>
                <img
                  key={currentImage}
                  src={currentImage}
                  alt={product.name}
                  className="w-full h-full object-cover animate-fade-up"
                  style={{ animationDuration: '0.35s' }}
                />
                {hasMany && (
                  <>
                    <button
                      onClick={() => go(-1)}
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                      style={{ color: '#4A2E1F' }}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => go(1)}
                      aria-label="Próxima foto"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                      style={{ color: '#4A2E1F' }}
                    >
                      <ChevronRight size={20} />
                    </button>
                    <span className="absolute bottom-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-black/45 text-white">
                      {current + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Informações */}
          <div className="space-y-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8" style={cardShadow}>
              <Link
                to={`/produtos?categoria=${product.category}`}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide px-3 py-1 rounded-full font-semibold mb-4 hover:opacity-80"
                style={{ backgroundColor: 'rgba(47,111,79,0.1)', color: '#2F6F4F' }}
              >
                <Leaf size={12} />
                {categoryLabels[product.category]}
              </Link>

              <h1 className="text-3xl md:text-4xl mb-4 leading-tight" style={serif}>
                {product.name}
              </h1>

              <div className="h-0.5 w-12 rounded-full mb-5" style={{ backgroundColor: '#C76A3A' }} aria-hidden="true" />

              <p className="text-base mb-6 leading-relaxed" style={{ color: '#6b4f3a' }}>
                {product.detailedDescription}
              </p>

              <div
                className="rounded-2xl p-4 mb-6 text-sm flex items-start gap-3"
                style={{ backgroundColor: '#F7F3E9', color: '#6b4f3a', border: '1px dashed #e0d3bd' }}
              >
                <Sprout size={18} className="flex-shrink-0 mt-0.5" style={{ color: '#2F6F4F' }} />
                Produto artesanal, feito sob encomenda. Consulte valores e disponibilidade no WhatsApp.
              </div>

              <div className="flex items-stretch gap-3">
                <QuantityStepper value={qty} onChange={setQty} />
                <button
                  onClick={() => {
                    addToCart(product, qty);
                    setQty(1);
                  }}
                  className="flex-1 flex items-center justify-center gap-2.5 bg-[#2F6F4F] hover:bg-[#245a3f] text-white px-4 py-3 whitespace-nowrap rounded-[30px] transition-all hover:-translate-y-0.5 text-base font-semibold shadow-lg"
                >
                  <ShoppingBasket size={20} />
                  Adicionar ao pedido
                </button>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-[30px] text-sm font-semibold transition-colors border-[1.5px] border-[#25D366] text-[#1a9e4b] hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle size={18} />
                Encomendar só este pelo WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-3xl p-6" style={cardShadow}>
                <h2 className="text-xl mb-4" style={serif}>Por que escolher?</h2>
                <ul className="space-y-2.5">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm" style={{ color: '#6b4f3a' }}>
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-px"
                        style={{ backgroundColor: 'rgba(47,111,79,0.12)', color: '#2F6F4F' }}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {product.ingredients.length > 0 && (
                <div className="bg-white rounded-3xl p-6" style={cardShadow}>
                  <h2 className="text-xl mb-4" style={serif}>Ingredientes</h2>
                  <ul className="flex flex-wrap gap-2">
                    {product.ingredients.map((ingredient) => (
                      <li
                        key={ingredient}
                        className="text-xs px-3 py-1.5 rounded-full"
                        style={{ color: '#6b4f3a', backgroundColor: '#F7F3E9', border: '1px solid #e8dece' }}
                      >
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl md:text-3xl flex-shrink-0" style={serif}>Você também pode gostar</h2>
              <span className="h-px flex-1" style={{ backgroundColor: '#e0d3bd' }} aria-hidden="true" />
              <Link
                to="/produtos"
                className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold hover:underline flex-shrink-0"
                style={{ color: '#2F6F4F' }}
              >
                <ArrowLeft size={16} />
                Todos os produtos
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} showCategory={false} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
