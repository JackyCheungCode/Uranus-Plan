# URANUS Fluent UI Workspace

Production frontend source for the URANUS strategy/documentation workspace.

## Stack
- React 18 + TypeScript
- Vite 6
- Microsoft Fluent UI React v9 (`@fluentui/react-components`)
- Fluent UI React Icons

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

Vite outputs the deployable static site to `dist/`. All interactive controls are Microsoft Fluent UI React v9 components. Layout-only CSS is limited to page structure and responsive behavior; control appearance and interaction are owned by Fluent UI and Fluent design tokens.