# Tallem Student Dashboard

Student-only dashboard built with React 19, JavaScript/JSX, and Vite 7.

## Stack

- React 19 + JavaScript/JSX + Vite 7
- Tailwind CSS 4
- React Router 7 with `/:lang/` language routes
- React Query, Zustand, react-hook-form, and yup
- i18next with Arabic and English locales

## Structure

- `src/api`: axios instance, API config, query client
- `src/config`: route, menu, and pagination config
- `src/globals`: shared layout, UI primitives, forms, tables, icons
- `src/features/auth`: login and join-request flows
- `src/features/absences`, `warnings`, `certificates`: feature services, hooks, and components
- `src/pages`: page shells that compose feature UIs
- `src/routes`: app routing and auth guard
- `src/stores`: auth, language, and date-format Zustand stores
- `src/utils`: cookies, localization helpers, date formatting, and form helpers

## Scripts

- `npm run dev`: start the dev server on port `5174`
- `npm run build`: create a production build
- `npm run lint`: run ESLint
- `npm run preview`: preview the production build

## Running

```bash
npm install
npm run dev
```

Open `http://localhost:5174`.
