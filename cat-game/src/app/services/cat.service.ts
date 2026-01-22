import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Cat } from '../models/cat.model';

@Injectable({
  providedIn: 'root',
})
export class CatService {
  // Na razie mock data - jutro podłączymy prawdziwe API
  getRandomCat(): Observable<Cat[]> {
    const mockCat: Cat = {
      name: 'Mock Cat',
      origin: 'Coming soon...',
      length: 'TBD',
    };

    return of([mockCat]);
  }

  getCatBreeds(): string[] {
    return ['Persian', 'Siamese', 'Maine Coon', 'Ragdoll'];
  }
}
