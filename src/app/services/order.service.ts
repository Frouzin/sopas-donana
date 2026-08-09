import { Injectable, computed, signal } from '@angular/core';
import { Litragem, ROTULO_LITRAGEM, Soup } from '../models/soup';
import { SITE, money, waLink } from '../site-info';

export interface ItemPedido {
  soup: Soup;
  litragem: Litragem;
  qtd: number;
}

/** Preço de um item já considerando a litragem escolhida. */
function precoDoItem(i: ItemPedido): number {
  return i.soup.precos[i.litragem];
}

/**
 * Guarda o "pedido" (carrinho) do cliente com signals e monta a
 * mensagem final para o WhatsApp. Cada combinação de sopa + litragem
 * é uma linha própria do pedido.
 */
@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly _itens = signal<ItemPedido[]>([]);
  readonly itens = this._itens.asReadonly();

  /** Gaveta lateral do pedido aberta? */
  readonly gaveta = signal(false);

  readonly totalItens = computed(() =>
    this._itens().reduce((s, i) => s + i.qtd, 0)
  );
  readonly totalPreco = computed(() =>
    this._itens().reduce((s, i) => s + i.qtd * precoDoItem(i), 0)
  );
  readonly vazio = computed(() => this._itens().length === 0);

  /** Uma linha do pedido é identificada por sopa + litragem. */
  private mesmoItem(i: ItemPedido, soup: Soup, litragem: Litragem): boolean {
    return i.soup.id === soup.id && i.litragem === litragem;
  }

  qtdDe(id: string, litragem: Litragem): number {
    return this._itens().find((i) => i.soup.id === id && i.litragem === litragem)?.qtd ?? 0;
  }

  adicionar(soup: Soup, litragem: Litragem): void {
    this._itens.update((itens) => {
      const existe = itens.some((i) => this.mesmoItem(i, soup, litragem));
      if (existe) {
        return itens.map((i) =>
          this.mesmoItem(i, soup, litragem) ? { ...i, qtd: i.qtd + 1 } : i
        );
      }
      return [...itens, { soup, litragem, qtd: 1 }];
    });
  }

  diminuir(soup: Soup, litragem: Litragem): void {
    this._itens.update((itens) =>
      itens
        .map((i) => (this.mesmoItem(i, soup, litragem) ? { ...i, qtd: i.qtd - 1 } : i))
        .filter((i) => i.qtd > 0)
    );
  }

  remover(soup: Soup, litragem: Litragem): void {
    this._itens.update((itens) =>
      itens.filter((i) => !this.mesmoItem(i, soup, litragem))
    );
  }

  limpar(): void {
    this._itens.set([]);
  }

  // ---- Gaveta ----
  abrirGaveta(): void { this.gaveta.set(true); }
  fecharGaveta(): void { this.gaveta.set(false); }

  // ---- WhatsApp ----
  private mensagemPedido(): string {
    const linhas = this._itens().map(
      (i) =>
        `• ${i.qtd}x ${i.soup.nome} (${ROTULO_LITRAGEM[i.litragem]}) — ${money(i.qtd * precoDoItem(i))}`
    );
    return [
      `Olá, ${SITE.nome}! 🍲`,
      `Quero fazer um pedido:`,
      ``,
      ...linhas,
      ``,
      `*Total: ${money(this.totalPreco())}*`,
      ``,
      `Meu nome: `,
      `Entrega ou retirada: `,
    ].join('\n');
  }

  /** Finaliza o pedido do carrinho no WhatsApp. */
  finalizarNoWhatsApp(): void {
    if (this.vazio()) return;
    window.open(waLink(this.mensagemPedido()), '_blank', 'noopener');
  }
}
