import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CatService } from '../../services/cat.service';
import { Cat } from '../../models/cat.model';

@Component({
  selector: 'app-cat-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cat-game.html',
  styleUrls: ['./cat-game.css'],
})
export class CatGameComponent implements OnInit {
  cat: Cat | null = null;
  loading = false;
  score = 0;

  constructor(private catService: CatService) {}

  ngOnInit(): void {
    this.loadCat();
  }

  loadCat(): void {
    this.loading = true;
    this.catService.getRandomCat().subscribe({
      next: (data) => {
        this.cat = data[0];
        this.loading = false;
      },
    });
  }
}
