import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, delay, mergeMap, of, throwError, timer } from 'rxjs';

import { USERS } from './users.data';

/** Stands in for the backend so the app runs without a server. */
export const mockApiInterceptor: HttpInterceptorFn = (req) => {
  const url = new URL(req.urlWithParams, location.origin);
  const auth = req.headers.get('Authorization');
  console.log(`[api] ${req.method} ${url.href}${auth ? `  Authorization: ${auth}` : ''}`);

  switch (url.pathname) {
    case '/api/users':
      return respond(req, USERS, 400);
    case '/api/users/search':
      return search(req, url.searchParams.get('q') ?? '');
    case '/v1/online':
      return respond(req, { online: 3 + Math.floor(Math.random() * 9) }, 150);
    default:
      return fail(req, 404, 'Not found');
  }
};

/** Broad queries match more rows and take longer, like a real database. */
function search(req: HttpRequest<unknown>, query: string): Observable<HttpEvent<unknown>> {
  const term = query.trim().toLowerCase();
  if (!term) {
    return fail(req, 400, 'Query must not be empty');
  }
  const matches = USERS.filter((user) =>
    [user.name, user.role, user.team].some((value) => value.toLowerCase().includes(term)),
  );
  return respond(req, matches, 250 + matches.length * 200);
}

function respond(
  req: HttpRequest<unknown>,
  body: unknown,
  latency: number,
): Observable<HttpEvent<unknown>> {
  return of(new HttpResponse({ status: 200, url: req.url, body })).pipe(delay(latency));
}

function fail(req: HttpRequest<unknown>, status: number, message: string): Observable<never> {
  return timer(200).pipe(
    mergeMap(() =>
      throwError(() => new HttpErrorResponse({ status, url: req.url, error: { message } })),
    ),
  );
}
