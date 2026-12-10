import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly _token = signal('session-token-of-signed-in-user');

  readonly token = this._token.asReadonly();
}
