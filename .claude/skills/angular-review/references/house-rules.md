# House rules

These are team conventions, not Angular correctness rules, so they're kept separate from the main
checklist. Edit, add to or delete them to match your team.

How to apply them:

- Only flag code **added or changed in this diff**. Never flag existing legacy code the diff
  didn't touch.
- Report these under **🟡 Should fix**, with `[House rule]` at the start of the title.

## H1. No model or constant exports from Angular class files

**Applies to:** `*.component.ts`, `*.directive.ts`, `*.service.ts`, `*.pipe.ts`, and any file whose
main export is decorated with `@Component`, `@Directive`, `@Injectable` or `@Pipe`.

**Flag a new `export` of any of these:**

| Exported thing | Move it to |
|---|---|
| `interface`, `type`, `enum`, or a class with no Angular decorator | `<feature>.model.ts` |
| `const` / `let` values, including config objects and lookup maps | `<feature>.constants.ts` |
| `InjectionToken`s | `<feature>.tokens.ts` |
| Standalone functions | `<feature>.utils.ts` (see H2) |

**Don't flag:**

- Non-exported (file-private) types and constants used only in that file.
- Functional guards, resolvers and interceptors
  (`export const authGuard: CanActivateFn = …`). These *are* the Angular artifact.
- `*.routes.ts` and `app.config.ts`.

## H2. Utility-shaped methods don't belong in component or directive files

**A method is utility-shaped when both of these are true:**

- It doesn't use `this`: no state, inputs, signals or injected services.
- Its result depends only on its arguments.

Typical examples: formatting, parsing, mapping API responses to view models, date math, validation
helpers, sort comparators and filter predicates. Static methods count too.

**Fix:** move it to `<feature>.utils.ts` as an exported pure function, or to `shared/utils/` if two
or more features use it, and add a spec. Pure functions can be tested without TestBed and reused
anywhere.

If the template calls it, also suggest a pure pipe or a `computed()` signal instead of a template
method call.

**Don't flag:** event handlers, lifecycle hooks, methods that use `this`, or one-line private
wrappers that only call an existing utility.
