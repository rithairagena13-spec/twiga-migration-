# TWIGA State Management Audit

## 1. Original Context Architecture

Before the Redux Toolkit migration, TWIGA used React Context API and the `useReducer` hook to manage shared application state.

The architecture consisted of:

| File | Responsibility |
|---|---|
| `src/context/AppContext.jsx` | Created the Context provider, initialized state with `useReducer`, and persisted state to localStorage. |
| `src/context/appReducer.js` | Managed application state transitions using a switch statement. |
| `src/context/useApp.js` | Provided a custom hook for accessing Context state and dispatching actions. |
| `src/data/initialState.js` | Defined the initial application state and loaded saved data from localStorage. |

### State initialization and persistence

The `AppProvider` initialized state using:

```jsx
const [state, dispatch] = useReducer(
  appReducer,
  initialState,
  loadFromStorage
);
```

It persisted the entire state whenever the state changed:

```jsx
useEffect(() => {
  localStorage.setItem("twiga", JSON.stringify(state));
}, [state]);
```

Components accessed shared state and dispatch through the `useApp` custom hook.

## 2. Original Reducer Responsibilities

The original reducer handled several unrelated application features through a single switch statement.

Actions included:

- `ADD_TASK`
- `TOGGLE_TASK`
- `DELETE_TASK`
- `ADD_SUBJECT`
- `SET_FILTER`
- `SET_SEARCH`
- `START_TIMER`
- `STOP_TIMER`
- `TOGGLE_THEME`
- `LOGIN`
- `LOGOUT`

This meant that task management, subjects, filtering, timer functionality, theme preferences, and authentication were managed in one reducer.

## 3. Identified Architectural and Performance Concerns

### 3.1 Broad Context subscriptions

The provider exposed one shared value containing both `state` and `dispatch`.

When the state changed, a new provider value was created. Components consuming that Context could re-render even when the particular state property they used had not changed.

### 3.2 One large reducer

The reducer handled multiple unrelated responsibilities in one switch statement. As the application grew, this could make state management more difficult to maintain, test, and extend.

### 3.3 Persistence on every state update

The `useEffect` in `AppContext.jsx` saved the complete application state whenever `state` changed. There was no debounce mechanism, so frequent updates could trigger repeated localStorage writes.

### 3.4 Limited state organization

The original architecture grouped all shared application state under one Context. This made feature-specific state selection less explicit.

## 4. Migration to Redux Toolkit

The migration was completed in commit `f6db02f` on December 4, 2026.

The migration:

- Removed `AppContext.jsx`.
- Removed `appReducer.js`.
- Removed `useApp.js`.
- Removed the `AppProvider` wrapper from `main.jsx`.
- Used Redux Toolkit's centralized store and Redux Provider.
- Introduced feature-based slices for application state.
- Used `useSelector` to read state and `useDispatch` to dispatch actions.
- Added selectors for derived application data.

The new architecture separates state management into feature slices, including tasks, subjects, timer, sessions, authentication, and UI theme.

## 5. Before-Migration Performance Measurements

**Status: Not captured.**

The Git history does not contain a complete Context-based study planner dashboard suitable for a fair performance comparison.

The original Context implementation is available in the earlier commits, but the complete study planner interface was introduced in the Redux migration commit `f6db02f`.

The earlier Context version displayed only a basic TWIGA heading. Comparing its performance with the complete Redux dashboard would not be a valid comparison because the interfaces and workloads are different.

Therefore, no before-migration render counts or timing measurements are reported in this audit.

## 6. Baseline Measurement Limitations

A valid before-and-after performance comparison requires the same application interface, data, user interactions, browser environment, and measurement procedure in both versions.

Since a complete Context-based version of the study planner is not available in the recorded Git history, equivalent before-migration measurements cannot be established from the existing versions.

This limitation should be considered when interpreting the performance results in `RESULTS.md`.

## 7. Conclusion

The original Context architecture provided a simple way to share application state, but it placed several unrelated responsibilities in one reducer and exposed the entire state through one Context provider.

Redux Toolkit introduced a more structured, feature-based state management architecture with centralized state, dedicated slices, selectors, and Redux DevTools support.

The migration improves the organization and maintainability of state management. Any claims about measured performance improvements must be supported by equivalent before-and-after measurements.