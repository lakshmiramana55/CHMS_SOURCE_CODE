# Pages Structure

This directory contains all page-level components that represent different routes or views in the application.

## Folder Structure

```
src/pages/
├── LoginPage.jsx          # Login page with form and demo accounts
└── index.js               # Export file
```

## Pages

### LoginPage
- **LoginPage.jsx**: Main login page that combines the LoginForm and DemoAccounts components
- Features a two-column layout on larger screens
- Responsive design that stacks on mobile devices
- Blue background matching the design mockup

## Usage

```jsx
import { LoginPage } from '../pages';

// Use in your main App component
<LoginPage />
```

## Layout

The LoginPage uses a responsive grid layout:
- **Desktop**: Two-column layout with login form on left, demo accounts on right
- **Mobile**: Single column layout with components stacked vertically
- **Background**: Solid blue background (#2563eb)
