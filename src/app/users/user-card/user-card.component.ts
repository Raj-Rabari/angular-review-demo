import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { initials } from '../../shared/utils/initials.utils';
import { FavouritesService } from '../favourites/favourites.service';
import { User } from '../user.model';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCardComponent {
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly favourites = inject(FavouritesService);

  readonly user = input.required<User>();

  protected readonly initials = computed(() => initials(this.user().name));
  protected readonly bio = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.user().bio));
  protected readonly expanded = signal(false);

  protected toggleBio(): void {
    this.expanded.update((expanded) => !expanded);
  }

  protected formatTenure(joinedOn: string): string {
    const years = new Date().getFullYear() - new Date(joinedOn).getFullYear();
    return years < 1 ? 'Joined this year' : `${years} yr${years === 1 ? '' : 's'} on the team`;
  }
}
