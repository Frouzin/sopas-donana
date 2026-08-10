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
  instagram: 'sopasdonana',
  instagramUrl: 'https://instagram.com/sopasdonana',
  // Horário de funcionamento (edite aqui e reflete no site inteiro):
  funcionamento: {
    dias: 'Segunda a sexta',
    horario: '17h30 às 20h',
    resumo: 'Seg a sex · 17h30–20h',
    abre: '17:30', // usados no seletor de horário de retirada (HH:MM)
    fecha: '20:00',
  },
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
