import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import * as Dialog from '@radix-ui/react-dialog';
import { X, ShoppingBasket, Trash2, MessageCircle, CheckCircle2 } from 'lucide-react';
import { buildOrderMessage, useCart } from '../cart/CartContext';
import { whatsappLink } from '../config';
import { QuantityStepper } from './QuantityStepper';

const serif = { fontFamily: "'Playfair Display', serif", color: '#4A2E1F' };
const NAME_KEY = 'direto-do-campo:nome';

const inputClass =
  'w-full rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#2F6F4F]';
const inputStyle = { border: '1.5px solid #e8dece', backgroundColor: '#ffffff', color: '#4A2E1F' };

export function CartDrawer() {
  const { lines, count, isOpen, close, setQty, setNote, remove, clear } = useCart();
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem(NAME_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(NAME_KEY, name);
    } catch {
      /* ignora */
    }
  }, [name]);

  // Ao reabrir, volta para a lista
  useEffect(() => {
    if (isOpen) setSent(false);
  }, [isOpen]);

  const sendOrder = () => {
    const message = buildOrderMessage(lines, { name, notes });
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const finish = () => {
    clear();
    setNotes('');
    setSent(false);
    close();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(o) => !o && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="cart-overlay fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px]" />
        <Dialog.Content
          className="cart-panel fixed right-0 top-0 bottom-0 z-[61] w-full sm:max-w-md flex flex-col shadow-2xl outline-none"
          style={{ backgroundColor: '#F7F3E9' }}
          aria-describedby={undefined}
        >
          {/* Cabeçalho */}
          <div className="flex items-center justify-between px-5 py-4 bg-white" style={{ borderBottom: '1px solid #e8dece' }}>
            <Dialog.Title className="flex items-center gap-2.5 text-xl" style={serif}>
              <ShoppingBasket size={22} style={{ color: '#2F6F4F' }} />
              Meu pedido
              {count > 0 && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ fontFamily: "'Poppins', sans-serif", backgroundColor: 'rgba(47,111,79,0.1)', color: '#2F6F4F' }}
                >
                  {count} {count === 1 ? 'item' : 'itens'}
                </span>
              )}
            </Dialog.Title>
            <Dialog.Close
              className="p-2 -mr-2 rounded-full hover:bg-[#F7F3E9] transition-colors"
              style={{ color: '#4A2E1F' }}
              aria-label="Fechar"
            >
              <X size={22} />
            </Dialog.Close>
          </div>

          {sent ? (
            /* Depois de enviar */
            <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
              <CheckCircle2 size={56} className="mb-5" style={{ color: '#25D366' }} />
              <h3 className="text-2xl mb-3" style={serif}>Pedido aberto no WhatsApp!</h3>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#7a5c48' }}>
                É só tocar em <strong>enviar</strong> na conversa do WhatsApp. Respondemos com os valores e a
                disponibilidade.
              </p>
              <button
                onClick={finish}
                className="w-full bg-[#2F6F4F] hover:bg-[#245a3f] text-white font-semibold px-6 py-3.5 rounded-[30px] transition-colors mb-3"
              >
                Pronto, limpar pedido
              </button>
              <button
                onClick={() => setSent(false)}
                className="text-sm font-medium hover:underline"
                style={{ color: '#2F6F4F' }}
              >
                Voltar e editar o pedido
              </button>
            </div>
          ) : lines.length === 0 ? (
            /* Vazio */
            <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
              <span
                className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                style={{ backgroundColor: 'rgba(199,106,58,0.12)', color: '#C76A3A' }}
              >
                <ShoppingBasket size={36} />
              </span>
              <h3 className="text-2xl mb-2" style={serif}>Seu pedido está vazio</h3>
              <p className="text-sm mb-8" style={{ color: '#7a5c48' }}>
                Adicione queijos e doces e envie tudo de uma vez pelo WhatsApp.
              </p>
              <Link
                to="/produtos"
                onClick={close}
                className="bg-[#2F6F4F] hover:bg-[#245a3f] text-white font-semibold px-7 py-3 rounded-[30px] transition-colors"
              >
                Ver produtos
              </Link>
            </div>
          ) : (
            <>
              {/* Itens */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                <ul className="space-y-3">
                  {lines.map((line) => (
                    <li key={line.id} className="bg-white rounded-2xl p-3" style={{ boxShadow: '0 2px 10px rgba(74,46,31,0.06)' }}>
                      <div className="flex gap-3">
                        <Link
                          to={`/produto/${line.id}`}
                          onClick={close}
                          className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden"
                          style={{ backgroundColor: '#EDE6D6' }}
                        >
                          <img src={line.product.image} alt="" className="w-full h-full object-cover" />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col">
                          <div className="flex items-start gap-2">
                            <Link
                              to={`/produto/${line.id}`}
                              onClick={close}
                              className="flex-1 text-sm leading-snug line-clamp-2 hover:text-[#2F6F4F]"
                              style={serif}
                            >
                              {line.product.name}
                            </Link>
                            <button
                              onClick={() => remove(line.id)}
                              className="p-1.5 -mt-1 -mr-1 rounded-full hover:bg-[#FBEAE3] transition-colors"
                              style={{ color: '#b0573a' }}
                              aria-label={`Remover ${line.product.name}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="mt-auto pt-2">
                            <QuantityStepper
                              size="sm"
                              value={line.qty}
                              onChange={(q) => setQty(line.id, q)}
                              label={`Quantidade de ${line.product.name}`}
                            />
                          </div>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={line.note}
                        onChange={(e) => setNote(line.id, e.target.value)}
                        placeholder="Observação (ex.: tamanho, sabor, versão)"
                        aria-label={`Observação para ${line.product.name}`}
                        maxLength={140}
                        className="mt-3 w-full rounded-lg px-3 py-2 text-xs outline-none focus:border-[#2F6F4F]"
                        style={{ border: '1px solid #efe7d8', backgroundColor: '#FBF8F2', color: '#4A2E1F' }}
                      />
                    </li>
                  ))}
                </ul>

                <Link
                  to="/produtos"
                  onClick={close}
                  className="block text-center text-sm font-medium py-2 hover:underline"
                  style={{ color: '#2F6F4F' }}
                >
                  + Adicionar mais produtos
                </Link>

                {/* Dados opcionais */}
                <div className="bg-white rounded-2xl p-4 space-y-3" style={{ boxShadow: '0 2px 10px rgba(74,46,31,0.06)' }}>
                  <div>
                    <label htmlFor="cart-name" className="block text-xs font-semibold mb-1.5" style={{ color: '#6b4f3a' }}>
                      Seu nome <span className="font-normal opacity-70">(opcional)</span>
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      maxLength={60}
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="cart-notes" className="block text-xs font-semibold mb-1.5" style={{ color: '#6b4f3a' }}>
                      Observações do pedido <span className="font-normal opacity-70">(opcional)</span>
                    </label>
                    <textarea
                      id="cart-notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={2}
                      maxLength={300}
                      placeholder="Ex.: retirada no sábado, entrega, presente..."
                      className={`${inputClass} resize-none`}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* Rodapé */}
              <div className="px-5 pt-4 pb-5 bg-white" style={{ borderTop: '1px solid #e8dece' }}>
                <p className="text-xs text-center mb-3" style={{ color: '#8a6a55' }}>
                  Os valores são combinados pelo WhatsApp.
                </p>
                <button
                  onClick={sendOrder}
                  className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-6 py-4 rounded-[30px] transition-colors shadow-lg"
                >
                  <MessageCircle size={20} />
                  Enviar pedido pelo WhatsApp
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Remover todos os itens do pedido?')) clear();
                  }}
                  className="w-full mt-2 text-xs font-medium py-2 hover:underline"
                  style={{ color: '#8a6a55' }}
                >
                  Esvaziar pedido
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
