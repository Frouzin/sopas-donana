import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WaIcon } from '../wa-icon/wa-icon';
import { OrderService } from '../../services/order.service';
import { Litragem, ROTULO_LITRAGEM, Soup } from '../../models/soup';
import { SITE, money } from '../../site-info';

@Component({
  selector: 'app-order-drawer',
  imports: [WaIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-drawer.html',
  styleUrl: './order-drawer.scss',
})
export class OrderDrawer {
  protected readonly order = inject(OrderService);
  protected readonly money = money;
  protected readonly rotulo = ROTULO_LITRAGEM;
  protected readonly func = SITE.funcionamento;

  /** Preço unitário de uma sopa na litragem escolhida. */
  protected precoDe(soup: Soup, litragem: Litragem): number {
    return soup.precos[litragem];
  }

  /** Lê o valor digitado de um <input> (para atualizar os signals). */
  protected val(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
}
