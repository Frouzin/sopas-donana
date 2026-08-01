import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WaIcon } from '../wa-icon/wa-icon';
import { waGeralLink } from '../../site-info';

@Component({
  selector: 'app-hero',
  imports: [WaIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly waGeral = waGeralLink();
}
