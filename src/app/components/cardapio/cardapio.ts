import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SoupCard } from '../soup-card/soup-card';
import { SOUPS } from '../../data/soups';
import { CATEGORIAS, Categoria } from '../../models/soup';

@Component({
  selector: 'app-cardapio',
  imports: [SoupCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cardapio.html',
  styleUrl: './cardapio.scss',
})
export class Cardapio {
  protected readonly categorias = CATEGORIAS;
  protected readonly filtro = signal<Categoria | 'todas'>('todas');

  /** Mostra os filtros por categoria só quando o cardápio é grande. */
  protected readonly mostrarFiltros = SOUPS.length > 5;

  protected readonly sopas = computed(() => {
    const f = this.filtro();
    return f === 'todas' ? SOUPS : SOUPS.filter((s) => s.categoria === f);
  });

  protected selecionar(id: Categoria | 'todas'): void {
    this.filtro.set(id);
  }
}
