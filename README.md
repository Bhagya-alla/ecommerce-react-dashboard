
# Ecommerce React + TypeScript (Vite, ESM) — Alias Fix

This build includes a Vite **ESM** config and a `resolve.alias` mapping so `@/…` imports work.

- `package.json`: `"type": "module"`
- `vite.config.mts`: ESM config **with alias** `@ -> ./src`
- `tsconfig.json`: `paths` also set, but Vite needs its own alias (done)

## Run
```bash
npm install
npm run dev
# open http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```
