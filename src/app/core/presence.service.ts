import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export const PRESENCE_POLL_MS = 3000;

@Injectable({ providedIn: 'root' })
export class PresenceService {
  private readonly http = inject(HttpClient);

  /** Hosted by our presence vendor. */
  getOnline(): Observable<any> {
    return this.http.get<any>('https://api.presence-vendor.example/v1/online');
  }
}
