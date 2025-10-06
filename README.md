# Online Quiz Application

This is a simple full-stack quiz application built with a React frontend and a Node.js backend.

## Core Features

- **Backend**:
  - Uses SQLite to store quiz questions.
  - Provides an endpoint to fetch questions.
  - Provides an endpoint to submit answers and calculate the score.

- **Frontend**:
  - A start page to begin the quiz.
  - A view that displays one question at a time with navigation.
  - A submit button on the final question.
  - A final screen that displays the user's score.

## Bonus Features Implemented

- A timer for the quiz on the frontend.
- The results page shows which questions were answered correctly or incorrectly.

## Setup and Running Locally

### Prerequisites

- Node.js and npm installed.

### Backend

1.  Navigate to the `backend` directory:
    ```sh
    cd backend
    ```
2.  Install the dependencies:
    ```sh
    npm install
    ```
3.  Start the server:
    ```sh
    npm start
    ```
    The backend server will be running on `http://localhost:3001`.

### Frontend

1.  Navigate to the `frontend` directory:
    ```sh
    cd frontend
    ```
2.  Install the dependencies:
    ```sh
    npm install
    ```
3.  Start the development server:
    ```sh
    npm start
    ```
    The application will open in your browser at `http://localhost:3000`.

## Running Tests

### Backend

No backend tests have been implemented yet. To add tests for the scoring logic, you could use a testing framework like Jest or Mocha.

### Frontend

To run the default tests for the React application, navigate to the `frontend` directory and run:

```sh
npm test
```

## Assumptions and Design Choices

- **Database**: I chose SQLite for its simplicity and because it's file-based, which means no separate database server is required for this project.
- **State Management**: The frontend uses React's built-in `useState` and `useEffect` hooks for state management. For a larger application, a more advanced state management library like Redux or Zustand would be a better choice.
- **API Design**: The API is designed to be simple and RESTful. The `/questions` endpoint intentionally does not send the correct answers to the client to prevent cheating.
- **Styling**: I used plain CSS for styling to keep the project lightweight. For a more complex project, a CSS-in-JS library (like styled-components) or a preprocessor (like Sass) would be beneficial for maintainability.
- **Error Handling**: Basic error handling is in place, but it could be made more robust for a production application.
