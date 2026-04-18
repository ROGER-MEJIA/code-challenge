# Code Challenge — Order Summary

> **Time limit: 20 minutes**

## Objective

In `src/helpers/getOrderSummary.ts` you will find an async function that fetches an order summary for a given user from
a REST API.

**The function contains multiple bugs and code quality issues.** Your goal is to:

1. **Fix** every functional bug so that all tests pass.
2. **Refactor** the code for readability and maintainability (e.g. extract types/interfaces, flatten nested logic).

We evaluate both correctness **and** code quality. A solution where all tests pass but the code is hard to read is not a
complete solution.

## What we evaluate

| Area                      | What we look for                                      |
| ------------------------- | ----------------------------------------------------- |
| **Async/Promises**        | Correct use of `await`                                |
| **Logic**                 | Correct conditions and calculations                   |
| **Refactoring**           | Removing unnecessary nesting, applying guard clauses  |
| **TypeScript**            | Proper types, no `@ts-nocheck` shortcuts              |
| **Custom hook** _(bonus)_ | Converting the function into a `useOrderSummary` hook |

## Project Structure

```
src/
├── components/
│   └── OrderSummary.tsx        # React component — may need attention too
├── helpers/
│   └── getOrderSummary.ts      # ⚠️  This is the main file to fix
├── __tests__/
│   └── getOrderSummary.test.ts # Unit tests — do NOT modify
├── mockApi.ts                  # Mock fetch interceptor for dev server
└── main.tsx                    # App entry point
```

## Bonus

These are not required, but we would love to see them:

- **Fix the memory leak** in `src/components/OrderSummary.tsx` — consider what happens when the component unmounts
  before the fetch resolves.
- **Convert `getOrderSummary` into a custom hook** (`useOrderSummary`) and wire it into `OrderSummary.tsx`. If you do
  this, you may adapt the tests accordingly (e.g. use `renderHook`, **update** imports).

## Rules

- ✅ You may freely modify `src/helpers/getOrderSummary.ts`.
- ✅ You may modify `src/components/OrderSummary.tsx`.
- ✅ You may create new files if needed (types, hooks, utils, etc.).
- ❌ **Do NOT modify** `src/__tests__/getOrderSummary.test.ts` — unless you convert the function to a custom hook, in
  which case you may adapt the tests as needed.

## Validation

```bash
npm test
```

All 5 tests must pass.

You can also run the dev server to see the component in the browser:

```bash
npm start
```

Once fixed, the app should display the following data:

```
John Doe
john@example.com
Status: Active

Orders (3)
- Widget — 2 x $10 = $20
- Gadget — 1 x $25 = $25
- Gizmo — 3 x $15 = $45

Total: $90
```

## Resources

- ✅ You may use Google or any online documentation.
- ❌ Do not use AI assistants (e.g. ChatGPT, Copilot, Claude).

## Hints

The bugs fall into these categories — we won't tell you how many there are in each:

- **Async** handling
- **Logic** (conditions and calculations)
- **Nesting** (deeply nested `if` blocks that should be flattened)
- **TypeScript** (type safety — watch out for `any`)
