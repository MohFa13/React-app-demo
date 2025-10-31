
# EPM React App

A minimal React + Vite + Tailwind app generated from your uploaded JSX. It includes light-weight UI components to mimic the shadcn/ui API used in the file, so no extra setup is required.

## Run locally

```bash
cd epm-react-app
npm i
npm start
# then open http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```

Notes:
- The custom Select is a wrapper over a native `<select>` to keep your original API (Select / SelectTrigger / SelectContent / SelectItem / SelectValue) working.
- Components live under `src/components/ui` and are intentionally minimal.
