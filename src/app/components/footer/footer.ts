import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WaIcon } from '../wa-icon/wa-icon';
import { SITE, waGeralLink } from '../../site-info';

@Component({
  selector: 'app-footer',
  imports: [WaIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly waGeral = waGeralLink();
  protected readonly ano = new Date().getFullYear();
}
