import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { UserCardComponent } from '../user-card/user-card.component';
import { UsersService } from '../users.service';

@Component({
  selector: 'app-directory',
  imports: [UserCardComponent],
  templateUrl: './directory.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DirectoryComponent {
  protected readonly users = toSignal(inject(UsersService).getAll());
}
