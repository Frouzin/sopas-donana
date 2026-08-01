import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-how-it-works',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss',
})
export class HowItWorks {
  protected readonly passos = [
    { n: '01', t: 'Escolha os sabores', d: 'Veja todas as sopas e toque em “Adicionar” nas que der vontade.' },
    { n: '02', t: 'Monte o seu pedido', d: 'Ajuste as quantidades no seu pedido, do jeitinho que você quer.' },
    { n: '03', t: 'Envie pelo WhatsApp', d: 'Com um toque, o pedido vira uma mensagem pronta para enviar.' },
    { n: '04', t: 'Receba quentinha', d: 'A gente combina a entrega ou retirada e o pagamento por lá mesmo.' },
  ];
}
