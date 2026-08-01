import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Soup } from '../../models/soup';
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

  protected qtd(): number {
    return this.order.qtdDe(this.soup().id);
  }
  protected adicionar(): void {
    this.order.adicionar(this.soup());
  }
  protected diminuir(): void {
    this.order.diminuir(this.soup());
  }
}
