Absolutely Pavitar! Below is the **full and detailed `fsd-structure.md`** markdown documentation you can drop into your project to help your team understand the **Feature-Sliced Design (FSD)** folder structure you’ve used. It explains everything including `ui/`, `api/`, `model/`, and more in a clear and structured way.

---

### 📄 `fsd-structure.md`

```markdown
# 🧠 Feature-Sliced Design (FSD) Architecture

This document explains the folder structure and architecture style used in this project, based on **Feature-Sliced Design (FSD)** — a scalable approach to organizing front-end code by business feature and domain logic, not technical layers.

---

## 📂 High-Level Folder Structure

```

src/
├── app/
├── shared/
├── entities/
├── features/
├── widgets/
├── processes/
├── pages/ or app/
└── app/providers/

```

Each top-level folder has a clear responsibility in the codebase. Let’s break down each one.

---

## 📁 `features/`

This contains **independent pieces of functionality** that a user can interact with — like `auth`, `upload`, or `filters`. A feature often connects entity logic and UI components to provide a complete workflow.

```

features/
└── auth/
├── ui/
├── model/
├── api/
└── lib/

````

### ▶️ `ui/`
- Holds **components related to the feature** that may depend on feature logic or API.
- Example: `LoginForm.tsx`, `ForgotPasswordForm.tsx`

```tsx
// LoginForm.tsx
import { useLogin } from '../model/useLogin';

export const LoginForm = () => {
  const { login } = useLogin();
  // ...
};
````

---

### 🧠 `model/`

* Contains **state management, business logic, and TypeScript types** for this feature.
* Examples:

  * Redux slices
  * Zustand stores
  * RTK Query endpoints
  * React hooks (`useLogin`, `useRegister`)
  * Feature-specific types/interfaces

```ts
// authSlice.ts
import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    }
  }
});
```

---

### 🌐 `api/`

* Responsible for all **network communication** and API calls related to the feature.
* Contains:

  * Axios calls
  * API wrappers
  * RTK Query endpoints

```ts
// loginUser.ts
import axios from 'axios';

export const loginUser = (email: string, password: string) => {
  return axios.post('/api/login', { email, password });
};
```

---

### 🧰 `lib/`

* Contains **pure logic and helper functions** specific to the feature.
* These functions should be side-effect free and reusable.

```ts
// validateCredentials.ts
export function validateCredentials(email: string, password: string) {
  return email.includes('@') && password.length >= 6;
}
```

---

## 📁 `entities/`

Entities are **domain models** such as `user`, `product`, `message`, etc. They represent app "nouns" and are typically reused across many features.

```
entities/
└── user/
    ├── ui/
    ├── model/
    └── lib/
```

* `model/` → State, selectors, domain logic
* `ui/` → Components like `UserAvatar`, `UserBadge`
* `lib/` → Helpers and utility functions (e.g. `getFullName()`)

---

## 📁 `widgets/`

Widgets are **composite UI components** that bring together multiple entities and features to form larger UI blocks.

Example:

```
widgets/
└── header/
    ├── ui/
    │   └── Header.tsx
    └── model/
```

Widgets are typically used in page layouts like headers, sidebars, dashboards, etc.

---

## 📁 `shared/`

This folder includes **generic, app-agnostic code** that can be used anywhere.

```
shared/
├── ui/         # Reusable UI components (buttons, inputs, layout)
├── lib/        # Generic utility functions (formatDate, debounce, etc.)
├── config/     # Global configs (i18n, env variables)
├── types/      # Global TypeScript types
└── assets/     # Static assets (images, icons, fonts)
```

---

## 📁 `processes/`

Houses **cross-cutting business flows** that span multiple features — e.g., authentication lifecycle, onboarding flow, or checkout process.

```
processes/
└── auth/
    ├── initAuth.ts
    └── sessionManager.ts
```

---

## 📁 `pages/` or `app/`

* If you're using **Next.js App Router**, use the `app/` folder to structure pages using layouts and server components.
* If you're using the traditional **Pages Router**, use the `pages/` folder.
* Compose widgets, features, and entities here to create complete pages.

---

## 📁 `app/providers/`

Central place for wrapping your application with **global context providers** like:

* ThemeProvider
* AuthProvider
* ReduxProvider
* i18nProvider

```
app/providers/
├── ThemeProvider.tsx
├── AuthProvider.tsx
└── RootProvider.tsx
```

---

## ✅ Naming Conventions

| Type       | Convention      | Example         |
| ---------- | --------------- | --------------- |
| Folders    | `kebab-case`    | `user-profile`  |
| Files      | `camelCase.tsx` | `loginForm.tsx` |
| Components | `PascalCase`    | `UserCard.tsx`  |
| Types      | `PascalCase`    | `UserProfile`   |

---

## 🧪 Example: `auth` Feature Structure

```
features/auth/
├── model/
│   ├── useAuth.ts
│   ├── authSlice.ts
│   └── types.ts
├── ui/
│   ├── LoginForm.tsx
│   └── AuthToggle.tsx
├── api/
│   └── loginUser.ts
└── lib/
    └── validateCredentials.ts
```

---

## 🔁 Reusability Tips

* Avoid importing `features` inside `entities`
* Avoid `widgets` depending on each other — they’re meant for composition only
* Keep `shared/ui/` atomic and stateless for reusability
* Use barrel exports (`index.ts`) where appropriate

---

## 📦 Summary

| Layer             | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `shared/`         | App-wide tools, UI kit, helpers               |
| `entities/`       | Domain-centric reusable logic & components    |
| `features/`       | Self-contained interactive logic (auth, etc.) |
| `widgets/`        | Composite UI built from entities/features     |
| `processes/`      | Cross-feature flows (auth lifecycle, etc.)    |
| `pages/` / `app/` | Route-specific composition                    |
| `providers/`      | Root-level providers (redux, theme, auth)     |

---