import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { BackToTop } from './shared/components/back-to-top/back-to-top';

@Component({
  imports: [RouterOutlet, Header, Footer, BackToTop],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
