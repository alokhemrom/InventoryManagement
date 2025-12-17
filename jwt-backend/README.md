# Inventory Management System - Backend

## Overview

This is the backend API for the Inventory Management System, built with **Spring Boot** and **Spring Security**. It provides secure REST endpoints for managing companies, employees, inventory items, and product categories with role-based access control.

## Technology Stack

- **Framework:** Spring Boot 3.x
- **Language:** Java 17+
- **Database:** MySQL (via JPA/Hibernate)
- **Security:** Spring Security with JWT
- **Build Tool:** Maven
- **ORM:** Jakarta Persistence API (JPA)

## Features

### Authentication & Authorization
- User registration and login with JWT tokens
- Role-based access control (ADMIN, USER)
- Secure password encoding

### Company Management
- Create and manage companies
- Associate companies with users
- View company details

### Employee Management
- Add employees to companies
- Update employee information (name, grade, department, salary)
- Delete employees with authorization checks
- Filter employees by company

### Inventory Management
- Add inventory items with product details
- Update inventory and quantity tracking
- Delete inventory items
- Search inventory by product name
- Filter out-of-stock items
- **Category support** - Assign and filter inventory by category

### Category Management (New)
- Create and manage product categories
- Organize inventory by category
- View category-wise inventory summaries
- Update and delete categories with authorization

## Project Structure

```
jwt-backend/
├── src/
│   ├── main/
│   │   ├── java/com/telusko/SecurityEx/
│   │   │   ├── controller/          # REST Controllers
│   │   │   ├── service/             # Business Logic
│   │   │   ├── model/               # JPA Entities
│   │   │   ├── repo/                # Repository Interfaces
│   │   │   ├── dto/                 # Data Transfer Objects
│   │   │   ├── exception/           # Custom Exceptions
│   │   │   ├── config/              # Configuration Classes
│   │   │   └── SecurityExApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── pom.xml
├── mvnw
└── README.md
```

## Installation & Setup

### Prerequisites

- Java 17 or higher
- MySQL Server 8.0 or higher
- Maven 3.8.1 or higher

### Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE inventory_management;
```

2. Update `application.properties` with your database credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/inventory_management
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
```

### Build and Run

1. Clone the repository and navigate to the backend directory:
```bash
cd jwt-backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token

### Company Management
- `POST /companies` - Create company (ADMIN)
- `GET /companies` - Get all companies (ADMIN)
- `GET /companies/{id}` - Get company details
- `PUT /companies/{id}` - Update company
- `DELETE /companies/{id}` - Delete company

### Employee Management
- `POST /employees/{companyId}` - Add employee
- `GET /employees/{companyId}` - Get company employees
- `PUT /employees/{employeeId}` - Update employee
- `DELETE /employees/{employeeId}` - Delete employee

### Inventory Management
- `POST /inventories/{companyId}` - Add inventory item
- `GET /inventories/{companyId}` - Get company inventory
- `PUT /inventories/{inventoryId}` - Update inventory
- `DELETE /inventories/{inventoryId}` - Delete inventory
- `GET /inventories/{companyId}/search?productName=xyz` - Search inventory
- `GET /inventories/{companyId}/out-of-stock` - Get out-of-stock items
- `GET /inventories/{companyId}/category/{categoryId}` - Get inventory by category

### Category Management
- `POST /categories/{companyId}` - Add category
- `GET /categories/company/{companyId}` - Get company categories
- `GET /categories/{categoryId}` - Get category details
- `PUT /categories/{categoryId}` - Update category
- `DELETE /categories/{categoryId}` - Delete category

## Security

- All endpoints (except `/auth/*`) require authentication via JWT token
- Authorization checks ensure users can only access their company's data
- ADMIN users have access to all data
- Passwords are hashed using bcrypt

## Models

### User
- id, username, password, role (ADMIN/USER)

### Company
- id, companyName, capacity, location, user (One-to-One)
- relationships: inventories, employees, categories

### Employee
- id, name, grade, dept, salary, company (Many-to-One)

### Inventory
- id, productName, description, qtyInStock, price, company, category

### Category
- id, categoryName, description, company (Many-to-One)

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## Contributing

1. Follow existing code conventions
2. Test all changes thoroughly
3. Ensure authorization checks are in place

## License

This project is licensed under the MIT License.
