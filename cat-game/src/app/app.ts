import { Component } from '@angular/core';
import { CatGameComponent } from './components/cat-game/cat-game';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CatGameComponent],
  template: '<app-cat-game></app-cat-game>',
  styles: [],
})
export class App {
  title = 'cat-game';
}
