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
- **TODO:** Implement the initial search request through an effect before adding saved-location refetches.

## 2026-12-10 — Controlled search form and shared types

- **Did:** Made the search form controlled by state in `App.tsx`, passed values and handlers to `SearchBar` through props, and added the `Units` and `SearchBarProps` types in `src/types.ts`.
- **Options considered:** Keep form state within `SearchBar` or in `App` and pass it through props; considered where the search values are needed and which component will initiate the API request.
- **Decision & justification:** Chose `App` as the state owner because the data is needed there to send the API request; `SearchBar` submits through a function prop. Extracted shared types to follow DRY and maintain the data shape in one place.
- **Concepts explained:** Controlled inputs read their values from React state; props pass data and callbacks between parent and child.
- **TODO:** Connect the submit handler to the weather search.

## 2026-12-10 — Weather API and effect cleanup

- **Did:** Recorded the source and cleanup approach for the initial weather search; implementation remains pending.
- **Options considered:** Open-Meteo, another public API without a key, or a local mock. For effect cleanup, abort the request with `AbortController` or ignore its result after a newer request/unmount. Criteria: required weather/location data, unit support, response mapping, and preventing stale results. Reading: `docs/TASK.md` → Features 3 and 6; `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Chose Open-Meteo because it is free, needs no API key, and supports metric/imperial parameters. Chose `AbortController` because it physically cancels the network request, preventing an old response from overwriting the current interface.
- **Concepts explained:** An effect runs side-effect work such as fetching; its cleanup can abort a request when the effect is replaced or the component unmounts.
- **TODO:** Implement and test the initial search flow, loading state, and human-readable errors; then revisit effects for per-location refetch.

## 2026-12-12 — Completing weather search

- **Did:** Completed the city geocoding and weather requests, loading and error states, and `WeatherCard` data flow. The student reports the search is verified in the browser, tests pass, and coverage is 97%.
- **Options considered:** Open-Meteo vs another key-free API or a local mock; abort in-flight requests vs ignore stale results. Criteria: required weather data, units support, and avoiding stale results. Reading: `docs/TASK.md` → Features 3 and 6; `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Followed the previously recorded choices: Open-Meteo was selected because it is free, needs no API key, and supports metric/imperial parameters; `AbortController` was selected to cancel outdated requests.
- **Concepts explained:** The effect cleanup aborts requests when the search changes or the component unmounts; `AbortError` is expected cancellation, not a user-facing failure.
- **TODO:** Implement saved locations using the already selected `useReducer` approach. Decide and record the broader test strategy before testing the custom hook, reducer, and Error Boundary.

## 2026-12-13 — Saved Locations, Refetch logic, and Testing strategy

- **Did:** Implemented `SavedLocation` types, `savedLocationsReducer`, and connected the UI to save, remove, and refetch weather for specific cities. Added comprehensive tests for the reducer, UI components, and App integration, achieving >80% test coverage.
- **Options considered:** For `ADD_LOCATION`: ignore duplicates vs overwrite. For `UPDATE_LOCATION`: merge fields vs full replace. For testing: test reducer as a pure function only vs testing reducer + UI integration.
- **Decision & justification:**
  1. Chose to **ignore duplicates** in `ADD_LOCATION` to prevent overwriting freshly updated data with stale data from the search form.
  2. Chose to **merge fields** in `UPDATE_LOCATION` using the spread operator, so partial updates (like temperature) don't wipe out the city name and coordinates.
  3. Chose **both pure reducer tests and UI tests**. Pure tests verify state transitions (filter, map, spread), while UI tests in `App.test.tsx` verify that button clicks correctly trigger `dispatch` and update the DOM.
- **Concepts explained:** Implemented `handleRefetch` using saved coordinates to skip the geocoding step. Used `.find()` to locate the city in the array and `dispatch` to update its status to `loading`, then `success` or `error`. Mocked `fetch` in tests using `vi.fn()` to simulate network responses.
- **TODO:** Implement the custom `useLocalStorage` hook to persist the saved locations list across page reloads. Then, design and implement the Error Boundary.

## 2026-12-13 — Local Storage Integration & Testing

- **Did:** Integrated the `useLocalStorage` custom hook into `App.tsx` to persist the saved locations list. Wrote comprehensive unit tests for the hook, achieving >90% total project test coverage.
- **Options considered:** Storing the list in memory only vs. syncing with `localStorage` via a custom hook. For testing, mocking the entire `localStorage` API vs. using the real `window.localStorage` provided by the test environment (jsdom).
- **Decision & justification:**
  1. Used a single call to `useLocalStorage` in `App` to get both the initial value and the setter, avoiding duplicate hook calls. This ensures the reducer initializes with persisted data and syncs back via `useEffect`.
  2. Wrote tests using `renderHook` to verify the hook works exactly like `useState`. Tested four key scenarios: returning the initial value on a fresh load, saving and reading data, supporting function-callbacks (`prev => next`), and gracefully falling back to the initial value if `localStorage` contains corrupted JSON.
- **Concepts explained:** A custom hook can share stateful logic. The `useLocalStorage` hook uses lazy initialization in `useState` to read from the browser storage once on mount, and a `try/catch` block to prevent the app from crashing if `JSON.parse` fails on bad data.

## 2026-12-13 — Knowledge Check (Saved Locations Logic)

- **Did:** Verified understanding of the saved locations data flow through a Q&A session.
- **Q1: Where do saved cities come from on page load?**
  - **Answer:** From `localStorage`. The `useLocalStorage` hook reads the data on initial mount.
- **Q2: What happens under the hood when "Save Location" is clicked?**
  - **Answer:** The `handleSave` function is called. It creates a city object and makes a `dispatch`. The reducer catches the action, checks for duplicates by `id`, and if none exist, returns a new array with the new city appended.
- **Q3: Why doesn't "Refresh" use the Geocoder to find coordinates again?**
  - **Answer:** During the initial search, coordinates are fetched and saved inside the `SavedLocation` object. When "Refresh" is clicked, the app takes these already saved coordinates and makes a direct request to the Weather API, saving a network call.
- **Concepts explained:** React detects state changes by comparing object references in memory (shallow comparison). The reducer uses the spread operator (`...state`) to create a new array reference, signaling React to re-render. Mutating the old array directly (`state.push(...)`) would keep the same reference and React would not update the UI.

## 2026-12-13 — Error Boundary and Final Tests

- **Did:** Implemented the `ErrorBoundary` class component to catch rendering errors and prevent the app from crashing with a blank screen. Wrapped the main `App` in `main.tsx`. Added tests for the error boundary.
- **Options considered:** Using a third-party library (e.g., `react-error-boundary`) vs. writing a native class component.
- **Decision & justification:** Chose the native class component because React doesn't provide a built-in hook for error boundaries. The fallback UI shows a friendly message and a reload button. `main.tsx` was excluded from test coverage (via config) because it's an entry point, while the boundary itself is fully tested by simulating a child component that throws an error.
- **Concepts explained:** Error boundaries use `getDerivedStateFromError` to update state and render a fallback UI, and `componentDidCatch` to log the error.

## 2026-12-16 — Syncing upstream template

- **Did:** Started merging `rolling-scopes-school/rs-react-setup` branch `functional-components` into `_Sapheeaa`; resolved conflicts by preserving the completed app and its tests, while applying the upstream YAML frontmatter quoting fixes and coverage source include.
- **Options considered:** Update from the upstream template or from the `functional-components` branch in the personal repository. The upstream history has no common ancestor with `_Sapheeaa`, so integration requires explicitly allowing unrelated histories.
- **Decision & justification:** Selected upstream and confirmed merging despite the unrelated histories to bring in the requested template changes.
- **Concepts explained:** Git's normal merge needs a shared ancestor; otherwise Git cannot determine a common base automatically. Conflicts were resolved by retaining completed project files where upstream contained starter placeholders.
- **TODO:** Run the project checks and complete the merge commit.
