import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, interval, mergeMap, of, startWith, switchMap } from 'rxjs';

import { PRESENCE_POLL_MS, PresenceService } from '../../core/presence.service';
import { UserCardComponent } from '../user-card/user-card.component';
import { User } from '../user.model';
import { UsersService } from '../users.service';

@Component({
  selector: 'app-user-search',
  imports: [ReactiveFormsModule, UserCardComponent],
  templateUrl: './user-search.component.html',
  styleUrl: './user-search.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserSearchComponent implements OnInit {
  private readonly usersService = inject(UsersService);
  private readonly presenceService = inject(PresenceService);

  protected readonly query = new FormControl('', { nonNullable: true });
  protected readonly results = signal<User[]>([]);
  protected readonly error = signal('');
  protected readonly online = signal(0);

  constructor() {
    this.query.valueChanges
      .pipe(
        debounceTime(250),
        mergeMap((term) => this.usersService.search(term)),
        catchError(() => {
          this.error.set('Something went wrong. Please try again.');
          return of([]);
        }),
        takeUntilDestroyed(),
      )
      .subscribe((users) => this.results.set(users));
  }

  ngOnInit(): void {
    interval(PRESENCE_POLL_MS)
      .pipe(
        startWith(0),
        switchMap(() => this.presenceService.getOnline()),
      )
      .subscribe((status) => this.online.set(status.online));
  }
}
