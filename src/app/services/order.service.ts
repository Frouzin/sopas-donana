import { Injectable, computed, signal } from '@angular/core';
import { Soup } from '../models/soup';
import { SITE, money, waLink } from '../site-info';

export interface ItemPedido {
  soup: Soup;
  qtd: number;
}

/**
 * Guarda o "pedido" (carrinho) do cliente com signals e monta a
 * mensagem final para o WhatsApp.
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
    this._itens().reduce((s, i) => s + i.qtd * i.soup.preco, 0)
  );
  readonly vazio = computed(() => this._itens().length === 0);

  qtdDe(id: string): number {
    return this._itens().find((i) => i.soup.id === id)?.qtd ?? 0;
  }

  adicionar(soup: Soup): void {
    this._itens.update((itens) => {
      const existe = itens.some((i) => i.soup.id === soup.id);
      if (existe) {
        return itens.map((i) =>
          i.soup.id === soup.id ? { ...i, qtd: i.qtd + 1 } : i
        );
      }
      return [...itens, { soup, qtd: 1 }];
    });
  }

  diminuir(soup: Soup): void {
    this._itens.update((itens) =>
      itens
        .map((i) => (i.soup.id === soup.id ? { ...i, qtd: i.qtd - 1 } : i))
        .filter((i) => i.qtd > 0)
    );
  }

  remover(soup: Soup): void {
    this._itens.update((itens) => itens.filter((i) => i.soup.id !== soup.id));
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
      (i) => `• ${i.qtd}x ${i.soup.nome} — ${money(i.qtd * i.soup.preco)}`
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
