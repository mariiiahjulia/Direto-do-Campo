export const WHATSAPP_NUMBER = '5544999763686';
export const PHONE_DISPLAY = '(44) 99976-3686';
export const INSTAGRAM_URL = 'https://instagram.com/direto_do_campo._';
export const INSTAGRAM_HANDLE = '@direto_do_campo._';
export const ADDRESS = 'Fazenda Ouro Verde, Guairaçá - PR';

export const whatsappLink = (message = 'Olá! Vim pelo site e gostaria de fazer uma encomenda.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const categoryLabels = {
  queijos: 'Queijos',
  doces: 'Doces',
  combos: 'Combos',
} as const;
