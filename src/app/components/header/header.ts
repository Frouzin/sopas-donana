import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { waGeralLink } from '../../site-info';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly order = inject(OrderService);
  protected readonly waGeral = waGeralLink();
  protected readonly menuAberto = signal(false);

  protected fecharMenu(): void { this.menuAberto.set(false); }
  protected alternarMenu(): void { this.menuAberto.update((v) => !v); }
}
