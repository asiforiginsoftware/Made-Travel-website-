# React + Vite

## Laravel authentication

The React login and registration form uses the Laravel API in `travel-api`.
Configure the Laravel database in `travel-api/.env`, then run:

```sh
cd travel-api
php artisan migrate
php artisan serve --host=localhost --port=8000
```

In another terminal, run the React app with `npm run dev`. During development,
the frontend defaults to the Laravel API at the same hostname on port `8000`.
In production it defaults to the same origin as the website; if Laravel runs at
a different URL, set `VITE_LARAVEL_API_URL` in the frontend environment to the
Laravel API origin (for example, `https://example.com`). Set
`CORS_ALLOWED_ORIGINS` in `travel-api/.env` to the comma-separated frontend
origins that should be allowed (for example, `https://example.com`). Keep the
frontend and API on the same hostname so Sanctum session cookies work.

## Admin dashboard

Register the account you want to use as an administrator, then promote it from
the `travel-api` directory:

```sh
php artisan tinker
```

In Tinker, run `App\Models\User::where('email', 'your-email@example.com')->update(['is_admin' => true]);`.
Run `php artisan migrate` after pulling changes to create the attestation and
upcoming trip tables. Sign in through the website's Login button; administrator
accounts are sent to `/admin`. The dashboard lets admins manage document
attestations and upcoming trips. Saved upcoming trips (name, location, price,
and image URL) appear in the website's Upcoming Trips section. Non-admin
accounts cannot manage these records.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
