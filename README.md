![alt text](image.png)

🛠️ Technologies Used
React - UI Library

Tailwind CSS - Styling

React Hooks - State management and lifecycle

Custom Hooks - Reusable business logic

Framer Motion - (Optional) For animations

Vite - Build tool (if used)

📁 Project Structure
text
expense-tracker/
├── src/
│   ├── components/
│   │   ├── ExpenseForm/
│   │   │   ├── ExpenseForm.jsx
│   │   │   └── index.js
│   │   ├── ExpenseList/
│   │   │   ├── ExpenseList.jsx
│   │   │   ├── ExpenseItem.jsx
│   │   │   └── index.js
│   │   ├── ExpenseSummary/
│   │   │   ├── ExpenseSummary.jsx
│   │   │   └── index.js
│   │   ├── SearchBar/
│   │   │   ├── SearchBar.jsx
│   │   │   └── index.js
│   │   ├── LoadingSpinner/
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── index.js
│   │   └── ErrorMessage/
│   │       ├── ErrorMessage.jsx
│   │       └── index.js
│   ├── hooks/
│   │   ├── useExpenses.js
│   │   └── index.js
│   ├── utils/
│   │   ├── categoryColors.js
│   │   └── index.js
│   ├── styles/
│   │   └── animations.css
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── public/
│   └── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
🏗️ Installation
Prerequisites
Node.js (v14 or higher)

npm or yarn

Steps
Clone the repository

bash
git clone https://github.com/yourusername/expense-tracker.git
cd expense-tracker
Install dependencies

bash
npm install
# or
yarn install
Start the development server

bash
npm run dev
# or
yarn dev
Open the application
Navigate to http://localhost:5173 in your browser

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
