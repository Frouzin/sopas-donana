import { Soup } from '../models/soup';

/**
 * Cardápio da Sopas Donana.
 * ► Para adicionar/editar uma sopa, basta alterar este arquivo.
 *   - preco: número em reais (ex.: 22.5 vira "R$ 22,50")
 *   - cor1/cor2: cores do "caldo" mostrado no card (claro → escuro)
 *   - destaque: true coloca o selo "Mais pedida"
 */
export const SOUPS: Soup[] = [
  {
    id: 'canja-da-donana',
    nome: 'Canja da Donana',
    descricao: 'Galinha caipira desfiada, arroz cateto e cheiro-verde da feira. A receita que começou tudo.',
    ingredientes: ['Galinha caipira', 'Arroz cateto', 'Cenoura', 'Cheiro-verde'],
    preco: 18,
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
    preco: 23,
    categoria: 'carne',
    cor1: '#E7A35A', cor2: '#B25A22',
    tags: ['Sem glúten'],
  },
  {
    id: 'caldo-verde',
    nome: 'Caldo verde da casa',
    descricao: 'Creme de batata sedoso, couve fatiada bem fininha e rodelas de calabresa dourada.',
    ingredientes: ['Batata', 'Couve', 'Calabresa', 'Azeite'],
    preco: 18,
    categoria: 'legumes',
    cor1: '#D7DE8C', cor2: '#6E8B36',
  },
  {
    id: 'sopa-de-feijao',
    nome: 'Sopa de feijão',
    descricao: 'Feijão cremoso batido na hora, temperado com carinho e queijo coalho tostado por cima.',
    ingredientes: ['Feijão', 'Queijo coalho', 'Cebola', 'Coentro'],
    preco: 19,
    categoria: 'vegetariana',
    cor1: '#C9975E', cor2: '#7A4A24',
  },
];
