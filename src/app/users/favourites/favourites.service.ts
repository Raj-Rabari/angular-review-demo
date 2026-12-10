import { Injectable, computed, signal } from '@angular/core';

import { User } from '../user.model';

@Injectable({ providedIn: 'root' })
export class FavouritesService {
  private readonly favourites = signal<User[]>([]);

  readonly count = computed(() => this.favourites().length);

  has(user: User): boolean {
    return this.favourites().some((favourite) => favourite.id === user.id);
  }

  toggle(user: User): void {
    const list = this.favourites();
    const index = list.findIndex((favourite) => favourite.id === user.id);

    if (index === -1) {
      list.push(user);
    } else {
      list.splice(index, 1);
    }

    this.favourites.set(list);
  }
}
