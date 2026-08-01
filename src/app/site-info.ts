/**
 * Dados de contato e da marca — edite aqui e reflete no site inteiro.
 */
export const SITE = {
  nome: 'Sopas Donana',
  // Número no formato internacional, só dígitos: 55 (Brasil) + 81 (DDD) + número
  whatsapp: '5581985536582',
  telefoneExibicao: '(81) 98553-6582',
  cidade: 'Recife · Pernambuco',
  slogan: 'Feita com amor, para aquecer o seu dia',
  // Ajuste o @ abaixo para o Instagram real da soparia:
  instagram: 'sopas.donana',
  instagramUrl: 'https://instagram.com/sopas.donana',
};

/** Formata um número em reais: 22.5 → "R$ 22,50" */
export function money(v: number): string {
  return 'R$ ' + v.toFixed(2).replace('.', ',');
}

/** Monta o link do WhatsApp com a mensagem já codificada. */
export function waLink(mensagem: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Mensagem genérica do topo/rodapé ("Falar no WhatsApp"). */
export function waGeralLink(): string {
  return waLink(`Olá, ${SITE.nome}! 🍲 Vim pelo site e gostaria de fazer um pedido.`);
}
