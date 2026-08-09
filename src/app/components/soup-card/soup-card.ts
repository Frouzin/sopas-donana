import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { LITRAGENS, LITRAGEM_PADRAO, Litragem, Soup } from '../../models/soup';
import { OrderService } from '../../services/order.service';
import { money } from '../../site-info';

@Component({
  selector: 'app-soup-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './soup-card.html',
  styleUrl: './soup-card.scss',
})
export class SoupCard {
  readonly soup = input.required<Soup>();

  private readonly order = inject(OrderService);
  protected readonly money = money;

  /** Tamanhos disponíveis + o que está selecionado no card. */
  protected readonly litragens = LITRAGENS;
  protected readonly litragem = signal<Litragem>(LITRAGEM_PADRAO);

  /** Preço da litragem escolhida no momento. */
  protected precoAtual(): number {
    return this.soup().precos[this.litragem()];
  }
  protected selecionar(l: Litragem): void {
    this.litragem.set(l);
  }

  protected qtd(): number {
    return this.order.qtdDe(this.soup().id, this.litragem());
  }
  protected adicionar(): void {
    this.order.adicionar(this.soup(), this.litragem());
  }
  protected diminuir(): void {
    this.order.diminuir(this.soup(), this.litragem());
  }
}
