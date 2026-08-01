export type Categoria =
  | 'carne'
  | 'frango'
  | 'frutos-do-mar'
  | 'legumes'
  | 'vegetariana';

export interface Soup {
  id: string;
  nome: string;
  descricao: string;
  ingredientes: string[];
  preco: number;          // em reais
  categoria: Categoria;
  cor1: string;           // gradiente da tigela (claro)
  cor2: string;           // gradiente da tigela (escuro)
  destaque?: boolean;     // aparece com selo "Mais pedida"
  tags?: string[];        // ex.: "Sem glúten", "Vegetariana", "Picante"
}

export interface FiltroCategoria {
  id: Categoria | 'todas';
  nome: string;
  emoji: string;
}

export const CATEGORIAS: FiltroCategoria[] = [
  { id: 'todas', nome: 'Todas', emoji: '🍲' },
  { id: 'carne', nome: 'Carnes', emoji: '🥩' },
  { id: 'frango', nome: 'Frango', emoji: '🍗' },
  { id: 'frutos-do-mar', nome: 'Frutos do mar', emoji: '🦐' },
  { id: 'legumes', nome: 'Legumes', emoji: '🥕' },
  { id: 'vegetariana', nome: 'Vegetarianas', emoji: '🌿' },
];
