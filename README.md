# Pipeline — SaaS CRM Dashboard

Week 1 milestone project (Advanced React Development & Frontend Engineering) for the
Code Room Hub MERN internship.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Demo logins

| Role  | Email               | Password  |
|-------|---------------------|-----------|
| Admin | admin@coderoom.dev  | admin123  |
| Agent | agent@coderoom.dev  | agent123  |

The login screen has one-click buttons that fill these in for you.

## Where each requirement lives

- **Auth flow / Protected routes** — `src/store/authSlice.js`, `src/routes/ProtectedRoute.jsx`.
  Session is kept in Redux and mirrored to `localStorage`, so a refresh keeps you signed in.
- **Role-based navigation** — `src/components/Sidebar.jsx` filters nav items by role;
  `/analytics` is wrapped in a second `ProtectedRoute` that only allows `Admin`.
- **Redux Toolkit** — `src/store/` (`authSlice`, `themeSlice`, `notificationsSlice`, `crmSlice`).
- **React Router** — `src/App.jsx` (nested routes, layout route, catch-all 404).
- **Lazy loading / performance** — `Customers`, `Analytics`, `Profile`, and `NotFound` are
  loaded with `React.lazy` + `Suspense` in `App.jsx`, so the login screen ships a small bundle.
- **API integration pattern** — `authSlice.js`'s `login()` thunk simulates a network call
  (delay + resolve/reject) exactly where a real `fetch('/api/auth/login')` would go.
- **Dashboard layouts / analytics charts** — `src/pages/Dashboard.jsx` and
  `src/pages/Analytics.jsx` (Recharts area, bar, and pie charts).
- **Dynamic tables, search & filters** — `src/pages/Customers.jsx`,
  `src/components/SearchFilterBar.jsx`, `src/components/DataTable.jsx` (paginated).
- **Notifications** — `src/components/NotificationsPanel.jsx` + `notificationsSlice.js`.
- **Dark/Light theme switching** — `src/store/themeSlice.js`, applied via Tailwind's
  `class` dark mode strategy in `layouts/DashboardLayout.jsx` / `App.jsx`.
- **Responsive design** — sidebar collapses into a drawer below `lg`, stat/chart grids
  reflow from 4 → 2 → 1 columns, table scrolls horizontally on small screens.
- **Form validation** — `src/pages/Login.jsx` and `src/pages/Profile.jsx` validate
  inline (email format, min length, required fields) before dispatching.

## Swapping in a real backend

Everything that stands in for a server lives in `src/data/mockData.js` plus the thunk in
`authSlice.js`. To connect a real API:

1. Replace `login()` in `authSlice.js` with a `fetch`/`axios` call to your auth endpoint.
2. Replace the static arrays in `mockData.js` with API calls (React Query or RTK Query
   fit naturally here since Redux Toolkit is already wired up).
3. Keep the slices' reducer shape the same so components don't need to change.
