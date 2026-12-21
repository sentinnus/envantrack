# Copilot instructions for EnvanTrack

## Project shape
- EnvanTrack is a Turkish-language, client-side inventory and maintenance PWA built with React 18, Vite 5, React Router 6, and Tailwind CSS 3. There is no server/API layer in the current app.
- `src/main.jsx` mounts `src/App.jsx`; `App.jsx` defines routes under the shared shell in `src/components/Layout.jsx`: dashboard (`/`), asset list/create/edit (`/varliklar`, `/varlik/yeni`, `/varlik/:id/duzenle`), asset detail (`/varlik/:id`), maintenance (`/bakim`), and QR center (`/qr`).
- Pages live in `src/pages/`, reusable dialogs and layout pieces in `src/components/`, domain/date helpers in `src/lib/format.js`, and persistence/demo data in `src/services/`.

## Data and domain conventions
- Persistence is browser `localStorage`, under key `envantrack_v1` in `src/services/storage.js`; the stored object has `assets`, `movements`, and `maintenance` arrays. There is no remote synchronization or shared cross-user database.
- `storage.init()` only reads/creates an empty database. Demo data is supplied by `seedIfEmpty()` in `src/services/seed.js`, currently invoked from `AssetsPage` on mount; it seeds each empty collection independently. Keep this distinction in mind when changing first-run behavior.
- The pages currently read/write `storage` directly, even though `src/services/repository.js` provides an async `InventoryRepository` abstraction. Follow the established direct-storage usage unless intentionally migrating callers consistently; avoid creating a second persistence path.
- Domain fields and enum values are Turkish (for example `ad`, `kategori`, `stok`, `minStok`, `durum`, `sonBakim`, `periyot`; status values `aktif`, `bakımda`, `arızalı`, `kullanılmıyor`). Preserve these persisted names/values when changing UI or data logic.
- Keep shared calculations and options in `src/lib/format.js` (such as `isCritical`, `maintenanceStatus`, categories, periods, and statuses), rather than duplicating business rules in pages. Dates are formatted for `tr-TR`; date-only values are parsed as local dates there.
- Asset stock changes and fault reports also append records to `movements`; maintenance completion updates both the maintenance list and the asset's `sonBakim`. Preserve these relationships when changing those actions.

## UI and integrations
- Use React function components/hooks and React Router for navigation; use the existing utility classes and shared CSS primitives (`.field`, `.btn-*`, `.card`, `.input-label`) defined in `src/index.css`.
- Tailwind's custom navy palette and typography are configured in `tailwind.config.js`. Icons come from `lucide-react`; QR labels are generated with `qrcode.react` (`QRCodeCanvas`) and printed via `window.print()` plus print rules in `src/index.css`.
- PWA behavior is configured through `vite-plugin-pwa` in `vite.config.js` and app metadata in `public/manifest.webmanifest`. Update the manifest/config together if changing app identity or install metadata. QR scanning library `html5-qrcode` is a dependency but is not currently used by the app.
- The maintenance route is currently a placeholder (`src/pages/MaintenancePage.jsx`); do not assume a full maintenance workflow already exists.

## Developer workflow
- Install dependencies with `npm install`; run the local dev server with `npm run dev` (Vite is configured for `127.0.0.1:5173`).
- Validate production output with `npm run build`; inspect it locally with `npm run preview`. The build also generates PWA service-worker assets in `dist/`.
- `package.json` currently has no test or lint scripts. Do not claim a test suite exists; at minimum run the production build after source changes.
- `dist/` is generated output; make source changes in `src/`, `public/`, or the root config rather than editing built files.
