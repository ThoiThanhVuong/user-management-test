# User Management System - Full Stack Developer Test

A modern, full-stack user management web application built with Node.js (Express), React, and PostgreSQL.

## Features

### Core Requirements
- **User Listing**: Real-time display of user data from PostgreSQL.
- **Sign-Up Form**: Interactive popup for adding new users.
- **Delete Functionality**: Secure soft-deletion with confirmation popups.
- **Export to CSV**: Download selected user data as a `.csv` file with a loading indicator.

### Plus Points (Bonus Features)
- **Full-Stack Pagination**: Optimized data fetching (5 users per page).
- **Multi-Column Sorting**: Sort by First Name, Last Name, or Email (Backend supported).
- **Form Validation**:
    - Email format verification.
    - Password match checking.
    - **Password Strength**: Minimum 6 characters, 1 uppercase, 1 number.
- **Dynamic UI**: Action buttons (Export) enable/disable based on selection states.
- **Modern Design**: Clean Responsive UI matching the requested layout with improved aesthetics.

---

##  Project Structure

```text
/backend          - Express.js API, PostgreSQL models
/frontend         - React.js (Vite), CSS Modules
schema.sql        - Database initialization script
```

---

## Setup Instructions

### 1. Database Setup (PostgreSQL)
1. Ensure you have **PostgreSQL** installed and running on your machine.
2. Create a new database named `user_management`:
   ```sql
   CREATE DATABASE user_management;
   ```
3. Run the initialization script located in `backend/schema.sql` to create the `users` table:
   ```bash
   psql -U your_username -d user_management -f backend/schema.sql
   ```
   *(Alternatively, copy-paste the content of `schema.sql` into your SQL editor).*

### 2. Backend Application
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your database credentials (`DB_USER`, `DB_PASSWORD`, etc.).
5. Start the server:
   ```bash
   npm run dev
   ```
   *The API will be available at `http://localhost:3000`.*

### 3. Frontend Application
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The application will be available at `http://localhost:5173`.*

---

## Assumptions & Notes
- **Security**: As per the brief, password encryption is not implemented for the purpose of this test.
- **Soft Delete**: Users are marked as `deleted=true` in the database instead of being permanently removed.
- **Sorting/Pagination**: These are handled on the backend to ensure scalability for larger datasets.
- **UI**: Custom CSS was used (Vanilla CSS) to ensure a lightweight and predictable design matching the provided screenshot.

## Testing
- To test the **Export** feature, select one or more rows using the checkboxes on the left.
- To test **Password Strength**, try entering a simple password like `123` in the Sign-Up form.
- To test **Sorting**, click on the column headers (arrows will indicate the sort direction).

---
*Developed by the candidate for the Technical Interview.*
