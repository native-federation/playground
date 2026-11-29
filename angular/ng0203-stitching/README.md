# NG0203 through entrypoint stitching

Reproduces the `NG0203` error described in
[native-federation discussion #176](https://github.com/orgs/native-federation/discussions/176):
an entrypoint borrowed from another build brings its own copy of Angular's internals.

| workspace | app            | Angular | publishes from `@angular/core`                   |
| --------- | -------------- | ------- | ------------------------------------------------ |
| `latest/` | host (:4200)   | 22.2.7  | `@angular/core` only (flat, pruned, no keepAll)  |
| `latest/` | mfe1 (:4201)   | 22.2.7  | `@angular/core` only                             |
| `older/`  | mfe2 (:4202)   | 22.2.6  | `@angular/core` + `@angular/core/rxjs-interop`   |

The host uses orchestrator **4.7.0**, the last version that stitches. mfe2 accepts `^22.2.0`, so it takes
`@angular/core` from the host, but `@angular/core/rxjs-interop` only exists in mfe2's build:

```
@angular/core              -> host build (22.2.7)
@angular/core/rxjs-interop -> http://localhost:4202/... (mfe2 build, 22.2.6)
```

`rxjs-interop.mjs` imports `inject` from Angular's internal `_pending_tasks-chunk.mjs`, not from `@angular/core`,
so `toSignal()` in mfe2 runs against a second DI runtime that has no injection context.

## Run

```bash
cd older  && pnpm install && pnpm start   # mfe2
cd latest && pnpm install && pnpm start   # host + mfe1
```

- http://localhost:4200/mfe1 renders.
- http://localhost:4200/mfe2 logs `NG0203: toSignal() can only be used within an injection context ...`

Bump `@softarc/native-federation-orchestrator` in `latest/` to `~4.10.0` to see the 4.8.0+ behaviour: no stitching,
mfe2 runs its whole `@angular/core` from its own build instead.
