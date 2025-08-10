# NimbusGuard (Vue 3 + Vite)

## Quick Start: Run the Dev Server

Prerequisites:
- Node.js 18+ (or 20+ recommended). Check with: `node -v`
- npm (comes with Node). Check with: `npm -v`

Steps (Windows PowerShell or Command Prompt):
1. Navigate to the project directory:
   - `cd C:\xampp\htdocs\rainmo`
2. Install dependencies (first time or when packages change):
   - `npm install`
3. Start the Vite dev server:
   - `npm run dev`

What to expect:
- Vite will start on a local URL like `http://localhost:5173/` (default port 5173).
- Your app entry is `index.html` and `src/main.js`.
- Press `q` in the terminal or hit `Ctrl+C` to stop the server.

Optional:
- Build for production: `npm run build` (outputs to `dist/`)
- Preview the production build locally: `npm run preview` (serves `dist/`)

Troubleshooting:
- If port 5173 is in use, Vite will suggest another port or you can specify one:
  - `npm run dev -- --port 3000`
- If you are serving other sites via XAMPP/Apache, note that Vite runs its own dev server; you do not need Apache for development.
- To access from another device on your LAN: `npm run dev -- --host` and use your machine's IP address.

---

This project uses Vue 3 with `<script setup>` SFCs. See the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) and the [Vue Tooling Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support) for more details.
