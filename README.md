<div align="center">

![Redux Practice Lab animated banner](./assets/redux-practice-banner.gif)

# Redux Practice Application

**A hands-on React + TypeScript practice project for learning global state management with Redux Toolkit.**

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.16-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Material UI](https://img.shields.io/badge/Material_UI-9-007FFF?logo=mui&logoColor=white)](https://mui.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

</div>

---

## About the project

This application is a practical learning project built to understand how Redux Toolkit manages shared application state in a React application. It brings together two interactive modules: a counter and a user management screen.

The interface uses Material UI components with a dark visual theme, while Redux Toolkit handles the shared state and React components dispatch actions to update it.

## What I built

### 1. Redux Counter

An interactive counter that demonstrates how an application can read and update a value stored in the Redux store.

- **Increment:** increases the counter by 1.
- **Decrement:** decreases the counter by 1.
- **Increase by 5:** dispatches an action with a payload to add 5.
- **Reset:** returns the counter to its initial value.
- **Live status:** displays whether the current value is positive, negative, or zero.
- **Visual feedback:** status icons and colors change according to the current value.

### 2. User Management

A user state module that demonstrates creating, updating, and clearing user information.

- **Create user:** stores a username and email in Redux state.
- **Update username:** changes the existing user's name.
- **Update email:** changes the existing user's email address.
- **Clear user:** removes the current user from the Redux state.
- **Conditional interface:** displays either the user profile and editing controls or an empty state.

### 3. Navigation

A navigation bar built with Material UI and React Router. Navigation links are generated from a shared `navLink` configuration, and the active route receives a different text color.

## Tech stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| TypeScript | Type safety across the application |
| Redux Toolkit | Store, slices, reducers, and actions |
| React Redux | Connecting React components to the Redux store |
| Material UI | Layout, components, icons, and styling |
| React Router | Client-side navigation |
| Vite | Development and build tooling |
| Tailwind CSS | Included in the project dependencies |

## Concepts practised

- Creating and using Redux slices
- Defining actions and reducers
- Dispatching actions with and without payloads
- Reading shared state with typed selector hooks
- Accessing dispatch through a typed custom hook
- Managing local form input with React `useState`
- Rendering UI conditionally from Redux state
- Building reusable, component-based interfaces
- Navigating between pages with React Router
- Styling responsive interfaces with Material UI's `sx` prop

## Project highlights

- Dark-themed interface with gradient accents
- Responsive layouts using Material UI containers and stacks
- Separate counter and user-management experiences
- Clear visual states for populated and empty user data
- Small, focused interactions that make Redux state changes easy to observe

## Dependencies

The project uses the following main runtime packages:

- `react` and `react-dom`
- `@reduxjs/toolkit` and `react-redux`
- `@mui/material` and `@mui/icons-material`
- `@emotion/react` and `@emotion/styled`
- `react-router-dom`
- `tailwindcss` and `@tailwindcss/vite`

Development tooling includes TypeScript, Vite, the React Vite plugin, and Oxlint.

## Learning goal

The main goal of this project is to move beyond component-level state and understand how multiple components can share and update a central state through Redux Toolkit.

This is a practice application, built as part of my journey in React, TypeScript, and modern frontend development.

---

<div align="center">

**Built with React, TypeScript, Redux Toolkit, and Material UI.**

</div>
