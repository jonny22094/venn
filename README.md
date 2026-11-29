# Onboarding Form

Front-end take-home task.

Stack: React 19, TypeScript, Vite, react-hook-form with zod, TanStack Query
and Tailwind. Tests use Vitest, React Testing Library and MSW.

## Running it

You need Node 24 (there is an `.nvmrc`).

```sh
npm install
npm run dev
```

The API URL is read from `VITE_API_URL` in `.env`. The file is committed
because it only holds the public endpoint from the task, so there is nothing
to set up.

Other commands:

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

GitHub Actions runs all four on every pull request and on pushes to `main`.

## Project structure

```
src/
├── api/
│   ├── http.ts            # fetch wrapper
│   ├── queryClient.ts     # TanStack Query defaults
│   └── requests/          # one folder per endpoint
│       └── <endpoint>/
│           ├── request.ts # function that calls the API
│           ├── schema.ts  # zod schema of the response, if there is one
│           ├── hook.ts    # hook used by components
│           └── mocks.ts   # MSW handlers for tests
├── components/
│   ├── ui/                # Button, TextField, Spinner
│   └── onboarding/        # the form, its schema and tests, the confirmation
├── constants/             # validation rules and messages
└── test/                  # Vitest setup and MSW server
```

This is more structure than one form needs. I set it up the way I'd start a
project that will grow: one folder per endpoint, one fetch wrapper in
`http.ts`, and responses parsed with zod before they reach a component.
