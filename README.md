## Approval Process (Frontend Only)

This is a React (Vite) single-page app that manages approval processes in the browser using localStorage. It shows seeded hardcoded processes on the Dashboard and allows adding new processes and rules (UI only; no backend).

### Run

```bash
npm install
npm run dev
```

### Tech

- React 18 + Vite
- React Router v6
- Zustand store
- localStorage persistence

### Flow

- Dashboard lists seeded and user-created processes
- Add Approval Process: enter name and description (required)
- Add Rule: enter criteria, approvers (comma-separated), on-approve and on-reject actions (all required)

All fields are validated; you cannot proceed unless filled.
