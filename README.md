# Tallem Student Dashboard

Student-only dashboard with the same UI, layout, and tooling as the main Tallem users dashboard. No roles or permissions — single “student” experience.

## Stack

- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS 4**
- **React Router 7** (with `/:lang/` for i18n)
- **React Query**, **Zustand**, **react-hook-form** + **yup**
- **i18next** (ar/en), same locale path and keys pattern
- Same **date format** preference (Gregorian / Hijri / Hijri Arabic-Indic) stored in Zustand
- Same **API** proxy and config (e.g. `/api/front`), different cookie keys so sessions don’t clash with the users dashboard

## Structure

- `src/api` – axios instance, config, query client
- `src/config` – routes and **student** menu (dashboard, study plan, absences, settings)
- `src/globals` – types, layout (Layout, Navbar, Sidebar), UI (Button, Input, Loader, ErrorBoundary), forms (FormInput), icons
- `src/features/auth` – login form, auth service, `useLoginMutation` / `useLogoutMutation`
- `src/pages` – Login, Dashboard, Study Plan, Absences, Settings (placeholders where needed)
- `src/routes` – `AppRoutes`, `ProtectedRoute` (auth only, no role checks)
- `src/stores` – auth, language, date format (same shape as users dashboard, different storage keys)
- `src/utils` – cookies (student-specific keys), `useLocale`, `useLanguagePath`, `dateFormatter`, `useFormWithValidation`

## Scripts

- `npm run dev` – dev server on **port 5174**
- `npm run build` – type-check + production build
- `npm run preview` – preview production build

## Assets

- Placeholder images are under `src/assets/images/` (logo, side logo, bg-layer). Replace with real assets from the main dashboard or your design (e.g. copy from `tallem-users-dashboard/src/assets/images/`).
- Fonts: CSS references `/src/assets/fonts/` (Cairo, Inter, Hacen). Copy the same font files from the users dashboard if you want identical typography.

## Locales

- `public/locales/en/translation.json` and `public/locales/ar/translation.json` with common, navbar, dateFormat, dashboard, menu, auth keys.

## Running

```bash
npm install
npm run dev
```

Open `http://localhost:5174`. Use the same backend (e.g. customer-login) if applicable; cookie names are prefixed with `tallem_student_dashboard_` so student and staff sessions stay separate.
