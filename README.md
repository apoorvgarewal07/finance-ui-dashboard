# Finance Dashboard UI

A clean and interactive finance dashboard built to track and understand financial activity. 

## Overview
This application provides users with an intuitive interface to manage and analyze their mock financial transactions. It features an overview dashboard with summary analytics & charts, and a full transaction view with filters, search, and simulated role-based form accessibility.

## Tech Stack
- **Frontend Framework**: React.js (via Vite for faster builds)
- **Styling**: Tailwind CSS (v4) with a custom CSS Variable design system
- **Charts**: Recharts
- **State Management**: React Context API (`FinanceContext.jsx`)
- **Icons**: Lucide React
- **Dates**: date-fns

## Key Features
1. **Overview Dashboard**:
   - Total Balance, Income, and Expense summary cards dynamically calculated.
   - Categorical visualization (Donut Chart) and Time-based visualization (Area Chart).
   - "Financial Insights" widget rendering observations automatically based on spending data.

2. **Transactions View**:
   - Tabular view of all mock transactions.
   - Search by Description / Category.
   - Filter by Income vs Expense.
   - Inline conditionally-rendered Modal for Adding or Editing transactions.

3. **Role-Based Simulated Access**:
   - **Viewer Role**: Default role. The user can consume visualizations and list details.
   - **Admin Role**: Unlocks "Add Transaction", Edit, and Delete action buttons across the interface.

4. **UI/UX Polish**:
   - Full implementation of a system Dark/Light mode toggle.
   - Reusable layout architecture spanning standard dashboard conventions.
   - Responsive design adapting gracefully to different screen sizes.

## Setup Instructions
1. Navigate into the application directory. Be certain your environment has Node.js installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server locally:
   ```bash
   npm run dev
   ```
4. Access the server (usually running on `http://localhost:5173`).
