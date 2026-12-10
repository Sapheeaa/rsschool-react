# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — State tool for saved locations

- **Did:** Recorded the initial state-management decision for the saved-locations collection.
- **Options considered:** `useState` vs `useReducer`; criteria: consistency of add/remove/refetch actions, per-item `idle → loading → success/error` lifecycle, and testability of update logic. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Chose `useReducer` because it keeps array-copying and action-specific logic outside the component in a reducer, while the component only sends messages about actions; this should keep the code simpler and clearer than many large state functions inside the component.
- **Concepts explained:** `useState` keeps a value and setter together in a component; `useReducer` keeps state plus a pure action-processing function together. The project needs both because saved locations combine data and per-item fetch statuses.
- **TODO:** Implement the reducer and reducer tests in small steps.

## 2026-12-10 — Component structure and search state ownership

- **Did:** Created `SearchBar`, `WeatherCard`, `SavedLocations`, and `LocationCard`, and rendered them from `App.tsx` to inspect the initial layout. The UI currently uses placeholder content.
- **Options considered:** For the search form state, keep it inside `SearchBar` and notify the parent on submit, or keep it in `App` and pass values/handlers through props. We considered where the values are needed and which component submits the API search. Reading: `docs/hooks.md` → Basic Hooks (`useState`); `docs/TASK.md` → Feature 2.
- **Decision & justification:** Chose `App` as the owner because the data is needed there to send the API request; `SearchBar` can submit it through a function prop. Split components to follow single responsibility and make them easier to test and reuse.
- **Concepts explained:** Props pass values and callback functions between a parent and child component; the parent can own state while a child displays and edits it through callbacks.
- **TODO:** Make the search input and units selector controlled before adding API requests.
