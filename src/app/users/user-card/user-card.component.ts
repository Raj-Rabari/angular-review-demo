import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

import { initials } from '../../shared/utils/initials.utils';
import { User } from '../user.model';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCardComponent {
  readonly user = input.required<User>();

  protected readonly initials = computed(() => initials(this.user().name));
  protected readonly expanded = signal(false);

  protected toggleBio(): void {
    this.expanded.update((expanded) => !expanded);
  }
}
