# Church Login Application - Project Structure

## Overview
A modern React application featuring a login screen with demo accounts, built with Vite, React, and Tailwind CSS. The design matches the provided UI mockup exactly.

## Project Structure

```
church/
├── public/
│   └── vite.svg
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── LoginForm/        # Login form components
│   │   │   ├── LoginForm.jsx     # Main login form
│   │   │   ├── ChurchLogo.jsx    # Church branding logo
│   │   │   └── index.js          # Export file
│   │   ├── DemoAccounts/     # Demo accounts components
│   │   │   ├── DemoAccounts.jsx  # Demo accounts container
│   │   │   ├── DemoAccountCard.jsx # Individual account card
│   │   │   └── index.js          # Export file
│   │   ├── index.js          # Central component exports
│   │   └── README.md         # Components documentation
│   ├── pages/                # Page-level components
│   │   ├── LoginPage.jsx     # Main login page
│   │   ├── index.js          # Export file
│   │   └── README.md         # Pages documentation
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx               # Main app component
│   ├── App.css               # Global styles
│   ├── index.css             # Base styles
│   └── main.jsx              # Application entry point
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── eslint.config.js          # ESLint configuration
└── PROJECT_STRUCTURE.md      # This file
```

## Key Features

### 🎨 Design Fidelity
- **Exact UI Match**: Replicates the provided design mockup precisely
- **Responsive Design**: Works on desktop and mobile devices
- **Modern Styling**: Clean, professional appearance with Tailwind CSS

### 🏗️ Component Architecture
- **Modular Structure**: Well-organized, reusable components
- **Separation of Concerns**: Clear separation between UI and logic
- **Scalable Design**: Easy to extend and maintain

### 📱 User Experience
- **Interactive Elements**: Hover effects, transitions, and form validation
- **Accessibility**: Proper labels, focus states, and keyboard navigation
- **Visual Feedback**: Clear visual cues for user interactions

## Components

### LoginForm
- **Email/Password Fields**: With validation and styling
- **Remember Me**: Checkbox functionality
- **Password Toggle**: Show/hide password with eye icon
- **Form Validation**: Client-side validation
- **Church Branding**: Integrated logo and branding

### DemoAccounts
- **Account Cards**: Individual cards for each demo account
- **Role Information**: Clear role and permission descriptions
- **Email Display**: Contact information for each account
- **Interactive Design**: Hover effects and clickable cards

## Styling

### Design System
- **Color Palette**: Blue primary (#2563eb), purple accents, yellow highlights
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent padding and margins using Tailwind
- **Borders**: Rounded corners and subtle borders

### Responsive Breakpoints
- **Mobile**: Single column layout
- **Desktop**: Two-column layout (form + demo accounts)
- **Tablet**: Adaptive layout that works on medium screens

## Development

### Getting Started
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Code Quality
- **ESLint**: Configured for React best practices
- **TypeScript Ready**: Easy to migrate to TypeScript
- **Component Documentation**: README files for each component group

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design works on all screen sizes

## Future Enhancements
- Authentication integration
- Form validation improvements
- Animation enhancements
- Dark mode support
- Internationalization
