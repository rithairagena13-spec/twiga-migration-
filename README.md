# Twiga — Study Planner

**Week 10 · Workshop 2: Migrating a Context-Based App to Redux Toolkit**

Twiga (meaning *let's learn*) is a study planner designed to help secondary-school students organize their tasks, manage study subjects, track focused study sessions, and monitor their learning progress.

This project was developed as part of the Advanced Frontend Web Development course. The workshop focused on migrating an application from React Context API with `useReducer` to Redux Toolkit while improving state organization, maintainability, and debugging.

## Team Members

- **Partner 1:** [IRAGENA Ritha]
- **Partner 2:** [NIYOMUBYEYI Nadine]

## Project Objectives

The main objectives of this project were to:

- Audit the original Context-based state management architecture.
- Identify problems associated with managing multiple application features in one context.
- Migrate global state incrementally to Redux Toolkit.
- Organize application state into feature-based slices.
- Replace Context consumers with Redux selectors and dispatch actions.
- Implement selectors for accessing and deriving state.
- Improve localStorage persistence.
- Use Redux DevTools to inspect application actions and state changes.
- Compare the original architecture with the migrated architecture.

## Application Features

Twiga includes the following features:

- **Task management:** Create, complete, and delete study tasks.
- **Subject management:** Organize study activities by subject.
- **Task filtering and search:** Find and organize tasks.
- **Pomodoro timer:** Track focused study time.
- **Study session history:** Record completed study sessions and review study statistics.
- **Theme management:** Switch between light and dark themes.
- **Authentication simulation:** Demonstrate login and logout state management.

## Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite | Development server and build tooling |
| Redux Toolkit | Centralized state management |
| React Redux | Connecting React components to Redux |
| JavaScript | Application logic |
| Tailwind CSS v4 | Styling |
| Redux DevTools | Inspecting actions and state changes |
| localStorage | Persisting selected application data |

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <https://github.com/rithairagena13-spec/twiga-migration-.git>
```

Navigate into the project directory:

```bash
cd twiga-migration-
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Production Build

To create a production build, run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## State Management Migration

### Before: React Context and useReducer

The original application used one shared `AppContext` to manage application state.

The provider used:

- `createContext()` to create the application context.
- `useReducer()` to manage state changes.
- A single reducer containing actions for tasks, subjects, search, filters, timer, theme, and authentication.
- `useEffect()` to save the application state to localStorage.

This approach was simple to start with, but as the application grew, multiple features shared one state-management structure. This made the application harder to organize and made it more difficult to identify which actions were responsible for state changes.

### After: Redux Toolkit

The application now uses Redux Toolkit with a centralized store configured using `configureStore()`.

The store is organized into six feature-based slices:

| Slice | Responsibility |
|---|---|
| `uiSlice` | Theme and interface preferences |
| `tasksSlice` | Task-related state and actions |
| `subjectsSlice` | Subject-related state and actions |
| `timerSlice` | Focus timer state |
| `sessionsSlice` | Study session records |
| `authSlice` | Login and logout state |

Each slice manages its own state and reducers using `createSlice()`.

React components access state through `useSelector()` and update state through `useDispatch()`.

### State Persistence

The migrated application uses a Redux store subscription to save selected state to localStorage.

The persisted slices are:

- Tasks
- Subjects
- Sessions
- UI preferences

A 500 ms debounce is used to avoid writing to localStorage immediately after every store update.

Timer state and authentication state are excluded from this persistence process.

### Search and Filter State

Search and filter values do not need to be part of the global Redux store. They belong closer to the components that use them, or in the URL when shareable filtering is required.

Keeping this kind of state local reduces unnecessary global state management.

## Project Structure

The application uses a feature-based state-management structure.

```text
src/
├── app/
│   └── store.js
├── context/
│   ├── authSlice.js
│   ├── subjectsSlice.js
│   ├── tasksSlice.js
│   ├── timerSlice.js
│   └── sessionsSlice.js
├── features/
│   └── ui/
│       └── uiSlice.js
├── components/
├── data/
├── styles/
├── App.jsx
└── main.jsx
```

The `store.js` file combines the reducers and configures persistence. The slices contain feature-specific state and actions, while React components display the application and interact with the store.

## Migration Documentation

The following documents provide more detail about the migration:

- **AUDIT.md:** Explains the original Context architecture, its design concerns, and the limitations of the available baseline measurements.
- **RESULTS.md:** Compares the original Context architecture with the Redux Toolkit implementation and records the available performance evidence.

## Workshop Reflection Questions

### 1. Which improvements came from Redux itself, and which came from better state placement? Could we have achieved most of the benefit by splitting contexts instead?

Redux Toolkit improved the organization of shared state by providing a centralized store, feature-based slices, generated actions, and Redux DevTools support. It also made it easier to trace state changes and organize reducers by responsibility.

However, not every improvement came from Redux itself. Moving search and filter values out of global state and keeping timer display updates local to the timer component are improvements in state placement. These decisions reduce the number of components affected by unrelated state changes.

Splitting the original Context into smaller contexts could also have reduced unnecessary re-renders. Therefore, Redux was not the only possible solution. Better state placement and separation of responsibilities were also important parts of the improvement.

### 2. For this application's size, was Redux worth it? What about if five more developers joined?

For a relatively small study planner, Redux Toolkit introduces some additional setup and structure that may not be necessary for every feature.

However, the application manages several related features, including tasks, subjects, timers, sessions, themes, and authentication. Redux Toolkit provides a consistent way to organize these shared features and inspect state changes.

If five more developers joined the project, the feature-based structure would become more valuable. Developers could work on separate slices and related components with clearer boundaries, making the application easier to maintain and extend.

### 3. What would we move to React Query if the app got a real backend?

If Twiga were connected to a real backend, we would use TanStack Query (React Query) for server-related data.

Examples include:

- Fetching tasks and subjects from an API.
- Creating, updating, and deleting tasks through API mutations.
- Fetching study session history and weekly statistics.
- Caching server responses.
- Managing loading and error states.
- Refetching data when server information changes.

Redux Toolkit would continue managing client-side application state, such as theme preferences, timer state, and authentication-related UI state where appropriate.

This would separate server state from client state and make data fetching and synchronization easier to manage.

## Performance Measurement Note

The original Context implementation and the final Redux implementation are not fully equivalent application versions in the repository history. The original Context version was a basic starting screen, while the complete study planner was introduced during the migration.

For that reason, numerical performance improvements should only be claimed when equivalent versions have been measured under the same conditions.

The available audit and results documents explain this limitation rather than inventing measurements.

## Conclusion

The Twiga migration demonstrates how an application can move from a single Context-based state-management structure to Redux Toolkit using feature-based slices.

The migration improved the organization of shared state, made state changes easier to inspect, and introduced more controlled persistence. It also demonstrated that choosing the right location for state is just as important as choosing a state-management library.

The result is a more structured foundation for maintaining and extending the Twiga study planner.