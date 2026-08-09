import { Soup } from '../models/soup';

/**
 * Cardápio da Sopas Donana.
 * ► Para adicionar/editar uma sopa, basta alterar este arquivo.
 *   - precos: um valor (em reais) para CADA litragem — 1L, 500ml, 350ml e 250ml.
 *             Ex.: '1L': 15  vira "R$ 15,00"  ·  '350ml': 8  vira "R$ 8,00".
 *   - cor1/cor2: cores do "caldo" mostrado no card (claro → escuro)
 *   - destaque: true coloca o selo "Mais pedida"
 *
 * Preços atuais (iguais para todas as sopas):
 *   1 L → R$ 15,00 · 500 ml → R$ 10,00 · 350 ml → R$ 8,00 · 250 ml → R$ 5,00
 */
export const SOUPS: Soup[] = [
  {
    id: 'canja-da-donana',
    nome: 'Canja da Donana',
    descricao: 'Galinha caipira desfiada, arroz cateto e cheiro-verde da feira. A receita que começou tudo.',
    ingredientes: ['Galinha caipira', 'Arroz cateto', 'Cenoura', 'Cheiro-verde'],
    precos: { '1L': 15, '500ml': 10, '350ml': 8, '250ml': 5 },
    categoria: 'frango',
    cor1: '#F6D77A', cor2: '#D99A1E',
    destaque: true,
    tags: ['Sem lactose'],
  },
  {
    id: 'sopa-de-carne',
    nome: 'Sopa de carne com legumes',
    descricao: 'Músculo macio desfiando no caldo, batata, cenoura, chuchu e macaxeira. Apurada devagar.',
    ingredientes: ['Músculo', 'Batata', 'Cenoura', 'Chuchu', 'Macaxeira'],
    precos: { '1L': 15, '500ml': 10, '350ml': 8, '250ml': 5 },
    categoria: 'carne',
    cor1: '#E7A35A', cor2: '#B25A22',
    tags: ['Sem glúten'],
  },
  {
    id: 'caldo-verde',
    nome: 'Caldo verde da casa',
    descricao: 'Creme de batata sedoso, couve fatiada bem fininha e rodelas de calabresa dourada.',
    ingredientes: ['Batata', 'Couve', 'Calabresa', 'Azeite'],
    precos: { '1L': 15, '500ml': 10, '350ml': 8, '250ml': 5 },
    categoria: 'legumes',
    cor1: '#D7DE8C', cor2: '#6E8B36',
  },
  {
    id: 'sopa-de-feijao',
    nome: 'Sopa de feijão',
    descricao: 'Feijão cremoso batido na hora, temperado com carinho e queijo coalho tostado por cima.',
    ingredientes: ['Feijão', 'Queijo coalho', 'Cebola', 'Coentro'],
    precos: { '1L': 15, '500ml': 10, '350ml': 8, '250ml': 5 },
    categoria: 'vegetariana',
    cor1: '#C9975E', cor2: '#7A4A24',
  },
];
