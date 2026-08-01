import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WaIcon } from '../wa-icon/wa-icon';
import { OrderService } from '../../services/order.service';
import { money } from '../../site-info';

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
}
