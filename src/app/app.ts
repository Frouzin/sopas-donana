import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Cardapio } from './components/cardapio/cardapio';
import { HowItWorks } from './components/how-it-works/how-it-works';
import { About } from './components/about/about';
import { Footer } from './components/footer/footer';
import { OrderDrawer } from './components/order-drawer/order-drawer';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Cardapio, HowItWorks, About, Footer, OrderDrawer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
