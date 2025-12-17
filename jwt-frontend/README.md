# Inventory Management System - Frontend

## Overview

This is the frontend application for the Inventory Management System, built with **Angular 17** and **Bootstrap 5**. It provides a modern, responsive UI for managing companies, employees, inventory items, and product categories with role-based access control.

## Technology Stack

- **Framework:** Angular 17+
- **Language:** TypeScript
- **Styling:** Bootstrap 5 & CSS
- **HTTP Client:** Angular HttpClient
- **Routing:** Angular Router
- **Form Handling:** Angular Forms

## Features

### Authentication
- User registration and login
- JWT token-based authentication
- Secure password handling
- Role-based navigation (ADMIN/USER)

### Dashboard
- Admin Dashboard for system-wide management
- User Dashboard for company-specific operations
- Quick access buttons for different modules

### Company Management
- View all registered companies (ADMIN)
- View company details with navigation options
- Company selection and management

### Employee Management
- Add new employees to a company
- View list of employees
- Edit employee information
- Delete employees with confirmation
- Search functionality

### Inventory Management
- Add inventory items with product details
- View company inventory in a sortable table
- Edit inventory items
- Delete items with confirmation
- **Search by product name**
- **Filter out-of-stock items**
- **Filter by category**
- **Assign categories to inventory items**
- Display category information in inventory list

### Category Management (New)
- Create and manage product categories
- View all categories for a company
- Edit category details
- Delete categories
- Organize inventory by categories
- **Category-wise inventory summary**
  - Total items and value per category
  - Visual card-based summary view
  - Summary statistics dashboard

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm 9+
- Angular CLI 17+
- Backend API running on `http://localhost:8080`

### Setup Environment

1. Navigate to the frontend directory:
```bash
cd jwt-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure API endpoint in `src/environments/environment.ts`:
```typescript
export const environment = {
  apiUrl: 'http://localhost:8080'
};
```

### Development Server

Run the development server:
```bash
ng serve
```
or
```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any source files.

### Production Build

Build the project for production:
```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## User Roles & Navigation

### ADMIN Role
- Access to Admin Dashboard
- Manage all companies
- View and manage all employees and inventory across companies
- System-wide oversight

### USER Role
- Access to User Dashboard
- View company-specific details
- Manage employees for their company
- Manage inventory for their company
- Manage categories for their company

## Components Overview

### Header Component
- Navigation bar with responsive menu
- Login/Logout buttons
- Role-based navigation links

### Dashboard Components
- **Admin Dashboard:** Company management cards
- **User Dashboard:** Company details and navigation buttons
- **Category Summary:** Category-wise inventory statistics

### List Components
- **Company List:** View all companies with details
- **Employee List:** CRUD operations for employees
- **Inventory List:** CRUD operations with filtering and search
- **Category List:** CRUD operations for categories

## Services

### AuthService
- User registration and login
- Token management
- Authentication status checks

### CompanyService
- Company operations and details

### EmployeeService
- Employee CRUD operations

### InventoryService
- Inventory CRUD operations
- Search and filtering

### CategoryService
- Category CRUD operations

## Guards

### AuthGuard
- Protects authenticated routes
- Redirects to login if not authenticated

### RoleGuard
- Restricts routes based on user role
- Prevents unauthorized access

## Testing

Run unit tests:
```bash
ng test
```

## Troubleshooting

### CORS Issues
Ensure the backend has CORS enabled for the frontend URL.

### 401 Unauthorized
Check if the JWT token is expired. Re-login to get a new token.

### API Connection Errors
Verify the API endpoint in `environment.ts` matches your backend URL.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.
