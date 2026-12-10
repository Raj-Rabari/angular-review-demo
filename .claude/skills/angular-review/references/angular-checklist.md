# Angular / TypeScript review checklist

Check each item only when it is relevant to the diff. Version notes say when a rule applies.

## 1. Correctness

- **Wrong RxJS flattening operator.**
  - `switchMap` for search, typeahead and navigation, so stale requests are dropped.
  - `concatMap` for ordered writes.
  - `exhaustMap` for submit buttons, so double clicks are ignored.
  - `mergeMap` only when order truly doesn't matter.
  - Flag `mergeMap` on search (an old, slow response can overwrite a newer one).
  - Flag `switchMap` on saves (the client drops the response of an in-flight write).
- **Nested `subscribe()` inside `subscribe()`.** Replace it with a flattening operator.
- **`catchError` in the wrong place.** On the outer stream it completes the whole stream after the
  first error, so a search box silently stops working. Put it inside the inner observable.
- **Signals**
  - `effect()` that writes to other signals. Prefer `computed()`, or `linkedSignal()` (v19+).
    Before v19, writing signals in an effect throws unless `allowSignalWrites` is set.
  - Side effects inside `computed()`.
  - Mutating an array or object in place, then calling `set()` with the same reference. No change
    is detected. Use `update(list => [...list, item])`.
- **Inputs**
  - Required inputs read in the constructor. They aren't available until `ngOnInit`, or inside a
    reactive context for signal inputs.
  - Mutating an `@Input()` object owned by the parent.
- **`@for` tracking.** `@for` without `track` won't compile. `track $index` on lists that reorder,
  filter or get replaced reuses the wrong DOM nodes. Track by a stable id.
- **Typed reactive forms.** `form.value` omits disabled controls; use `getRawValue()` when they're
  needed.
  - **Don't flag** an initial emission from `valueChanges` or `statusChanges`. They emit only on
    later changes, never on subscribe, unless the code adds `startWith()`.
- **Routing.** Using `route.snapshot.paramMap` in a component the router reuses when only the param
  changes (detail → detail navigation). Use the `paramMap` observable or input binding.
- **Building URLs and queries.** User input put into URLs without `encodeURIComponent` or
  `HttpParams`.

## 2. Memory leaks

- `.subscribe()` in a component, directive or pipe with no cleanup: no `takeUntilDestroyed()`
  (v16+), no `DestroyRef`, no `async` pipe, no `toSignal()`.
  - **Don't flag** one-shot `HttpClient` calls (they complete).
  - **Don't flag** `ActivatedRoute` observables (the router cleans them up).
  - A subscription to a `FormControl`/`FormGroup` the component itself owns is not a true leak,
    because it's garbage-collected with the component. But in-flight work (HTTP calls, timers)
    can still run and set state after destroy. That's **Should fix**, not a Blocker.
- `takeUntilDestroyed()` called outside an injection context without passing a `DestroyRef`.
  This throws at runtime.
- `addEventListener`, `setInterval`, `ResizeObserver`/`IntersectionObserver`, or chart and map
  instances never torn down.
- Root services that hold subscriptions or caches/Maps that grow forever.
- `shareReplay(1)` on a never-completing source. It keeps the source alive after every subscriber
  leaves. Use `shareReplay({ bufferSize: 1, refCount: true })` when that isn't intended.

## 3. Security

- `bypassSecurityTrustHtml/Url/ResourceUrl/Script/Style` on anything a user, an API or a URL
  can influence. This is a **Blocker**.
- Writing to the DOM directly in a way that skips Angular sanitisation:
  `nativeElement.innerHTML =`, `Renderer2.setProperty(el, 'innerHTML', …)`, `document.write`.
- **Don't flag** plain `[innerHTML]="value"`. Angular sanitises it unless it's combined with a
  bypass.
- Secrets in `environment*.ts`. They ship to every browser.
- Interceptors that attach auth tokens to every request, including third-party domains.
- A change that relies on a route guard as the only access control (**Verify:** the server
  enforces it too).

### If this is an Electron app

- `BrowserWindow` with `nodeIntegration: true`, `contextIsolation: false` or `sandbox: false`.
- `contextBridge` exposing all of `ipcRenderer` or generic `send`/`invoke` passthroughs instead
  of named functions.
- IPC handlers in the main process that trust renderer input (file paths, shell commands, URLs
  passed to `shell.openExternal`).
- `ipcRenderer.on` listeners added in components and never removed.

## 4. Performance

- Templates that call methods or getters doing real work (filtering, mapping, sanitising). These
  run on every change detection cycle. Use `computed()` or a pure pipe.
- A new component without `OnPush` in a codebase that uses `OnPush` everywhere.
- The same observable used with `| async` several times, which fires duplicate HTTP calls.
- Long lists without proper `track` or virtual scrolling.
- Heavy imports (full `lodash`, `moment`, chart libraries) added to eagerly loaded code. Suggest
  lazy routes or `@defer` (v17+).
- In zone-based apps: high-frequency listeners (scroll, mousemove, intervals) that trigger change
  detection. Use `NgZone.runOutsideAngular`. Skip this in zoneless apps.

## 5. Angular idioms (nits only, and only when the codebase already does it)

- `@if`/`@for` instead of `*ngIf`/`*ngFor` (v17+).
- `input()`/`output()`/`model()` (v17.1+/v17.3+) instead of decorators.
- Standalone components instead of new NgModules (default since v19).
- `toSignal()` for observables that feed templates (v16+).
- `inject()` vs constructor DI is a style choice. Never flag it as an error.
- Don't propose migrations in a review. At most one line: "Consider …".

## 6. TypeScript

- New `any`, explicit or implicit. A common source: `http.get(url)` without a generic. Prefer a
  typed interface, or `unknown` plus narrowing.
- `as` casts that hide a real mismatch, especially `as unknown as X`.
- Non-null `!` on values that really can be null: `paramMap.get()`, `Array.find()`, a
  `@ViewChild` read before the view initialises.
- `catch (e)` that treats `e` as an `Error` without narrowing.
- A switch over a union with no exhaustive `never` check, when the diff adds a new union member.
- Optional chaining that hides a bug, e.g. `user?.id` passed to an API that requires an id.
- Services exposing writable state. Expose `signal.asReadonly()` or `subject.asObservable()`.

## 7. Tests

- Changed logic in services, pipes, guards or interceptors with no spec changes. **Should fix**,
  not a Blocker.
- New specs that only assert `toBeTruthy()` on component creation.
