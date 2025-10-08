# Employee Data Management

A simple but full-featured web application for managing employee data. This project demonstrates a complete full-stack application with a React frontend, a Node.js/Express backend, and an SQLite database.

## Core Features

- **Full CRUD Functionality**: Create, Read, Update, and Delete employee records.
- **RESTful API**: A clean and robust backend API for handling employee data.
- **Interactive UI**: A user-friendly interface built with React for seamless data management.

## Bonus Features

- **Search/Filter**: A search bar to easily find employees by name.
- **Form Validation**: Frontend validation to ensure data integrity.
- **Backend Tests**: A full test suite for the backend API to ensure reliability.

## Tech Stack

- **Frontend**: React, Axios
- **Backend**: Node.js, Express, SQLite
- **Testing**: Mocha, Supertest

## Setup and Installation

To run this project locally, you'll need to have Node.js and npm installed.

### 1. Backend Setup

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```
The backend server will be running on `http://localhost:5000`.

### 2. Frontend Setup

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the React application
npm start
```
The frontend development server will open in your browser at `http://localhost:3000`.

## Running Tests

To run the backend test suite:

```bash
# Navigate to the backend directory
cd backend

# Run the tests
npm test
```

## Design Choices and Assumptions

- **Database**: SQLite was chosen for its simplicity and ease of setup, making it ideal for a small-scale project. For a production environment, a more robust database like PostgreSQL or MySQL would be recommended.
- **Styling**: Basic CSS is used for styling to keep the focus on functionality. No external CSS frameworks were used.
- **State Management**: React's built-in `useState` and `useEffect` hooks are used for state management. For a larger application, a more advanced state management library like Redux or Zustand might be beneficial.
- **Error Handling**: Basic error handling is implemented on both the frontend and backend. In a real-world application, more comprehensive error logging and user feedback would be necessary.
