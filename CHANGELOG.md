# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — State tool for saved locations

- **Did:** Recorded the initial state-management decision for the saved-locations collection.
- **Options considered:** `useState` vs `useReducer`; criteria: consistency of add/remove/refetch actions, per-item `idle → loading → success/error` lifecycle, and testability of update logic. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Chose `useReducer` because it keeps array-copying and action-specific logic outside the component in a reducer, while the component only sends messages about actions; this should keep the code simpler and clearer than many large state functions inside the component.
- **Concepts explained:** `useState` keeps a value and setter together in a component; `useReducer` keeps state plus a pure action-processing function together. The project needs both because saved locations combine data and per-item fetch statuses.
- **TODO:** Decompose the UI and create the basic component structure; then implement the reducer and reducer tests in small steps.
