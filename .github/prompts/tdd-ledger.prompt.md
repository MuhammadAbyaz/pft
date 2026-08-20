---
name: tdd-ledger
description: Enforces test-driven development for business logic, especially double-entry ledger validations. Use before implementing any business logic in this repo.
---

# TDD for ledger and business logic

This is a double-entry accounting platform (Risk R-1: data integrity in the
dual-entry ledger). Business logic bugs here are financial-correctness bugs,
not cosmetic ones.

## Rule

Before implementing any business logic — ledger postings, balance
calculations, transaction validation, account reconciliation, RBAC permission
checks — you must:

1. Write a failing Vitest test first that describes the expected behavior,
   including edge cases (e.g. a ledger entry whose debits and credits don't
   balance, a negative amount, a missing account reference).
2. Run the test and confirm it fails for the expected reason.
3. Implement the minimum code to make it pass.
4. Refactor with the test suite green.

Do not write the implementation first and backfill tests afterward. Do not
skip this for "obviously correct" ledger math — that is exactly where silent
rounding/sign errors hide.

## Where this applies

- Anything under a future `ledger/`, `transactions/`, or `accounts/` domain.
- Auth/RBAC permission logic (`src/lib/auth.ts` and anything authorizing
  Viewer/Editor/Admin roles).
- Any Drizzle schema constraint meant to enforce an invariant (e.g. a
  transaction's postings must sum to zero) — write a test that inserts data
  violating the invariant and expect it to be rejected.

## Tooling in this repo

- Test runner: Vitest (`pnpm test`, `pnpm test:watch`).
- Component tests: React Testing Library (`@testing-library/react`,
  `@testing-library/jest-dom`), setup in `src/test/setup.ts`.
- Config: `vitest.config.ts`. Tests live next to the code as `*.test.ts(x)`.
- Examples: `src/db/schema.test.ts`, `src/components/ui/button.test.tsx`.
