export type Categoria =
  | 'carne'
  | 'frango'
  | 'frutos-do-mar'
  | 'legumes'
  | 'vegetariana';

/** Tamanhos vendidos, por litragem. */
export type Litragem = '1L' | '500ml' | '350ml' | '250ml';

export interface OpcaoLitragem {
  id: Litragem;
  rotulo: string;   // texto exibido no card e no pedido: "1 L", "500 ml"…
  ml: number;       // volume em mililitros (só informativo)
}

/** Ordem em que os tamanhos aparecem no card (do maior para o menor). */
export const LITRAGENS: OpcaoLitragem[] = [
  { id: '1L',    rotulo: '1 L',    ml: 1000 },
  { id: '500ml', rotulo: '500 ml', ml: 500 },
  { id: '350ml', rotulo: '350 ml', ml: 350 },
  { id: '250ml', rotulo: '250 ml', ml: 250 },
];

/** Litragem que já vem selecionada no card. */
export const LITRAGEM_PADRAO: Litragem = '500ml';

/** Atalho id → rótulo, usado no carrinho e na mensagem do WhatsApp. */
export const ROTULO_LITRAGEM: Record<Litragem, string> = {
  '1L': '1 L',
  '500ml': '500 ml',
  '350ml': '350 ml',
  '250ml': '250 ml',
};

export interface Soup {
  id: string;
  nome: string;
  descricao: string;
  ingredientes: string[];
  precos: Record<Litragem, number>;   // preço (em reais) para cada litragem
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
