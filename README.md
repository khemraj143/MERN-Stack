# Shopping Cart JS

🎥 **Demo Video:**  
[![Watch the video](https://cdn.loom.com/sessions/thumbnails/d6ddc9a38f124f9ba0e4ea97dffe6668-with-play.jpg)](https://www.loom.com/share/d6ddc9a38f124f9ba0e4ea97dffe6668?sid=d6dd174a-8f38-42b6-a256-9873c1c706a4)

A minimal e-commerce site to list products and manage a shopping cart, built with a React frontend and a Node.js/Express backend.

## Core Features

- **Product Listing**: Fetches and displays a list of products from a backend API.
- **Shopping Cart**: Users can add items to a cart, adjust quantities, and see a running total.
- **Simulated Checkout**: A checkout process that sends the cart data to the backend.
- **Persistent Cart**: The cart's contents are saved in `localStorage`, so they are not lost when the page is refreshed.

## Setup and Running Locally

This project is split into two parts: a `frontend` application and a `backend` server. You will need to run both simultaneously.

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the server:**
    ```bash
    npm run dev
    ```
    The backend server will start on `http://localhost:3300`. Using `npm run dev` will run the server with `nodemon`, which automatically restarts it when you make changes to the code.

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd ../frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the application:**
    ```bash
    npm start
    ```
    The React development server will start, and the application will automatically open in your web browser at `http://localhost:3000`.

## Running Tests

Backend tests have not been implemented yet. Once they are added using a framework like Jest, you can run them with the following command inside the `backend` directory:

```bash
npm test
```

## Assumptions & Design Choices

- **Simplicity Over Complexity**: The project intentionally avoids complex setups. For instance, product data is hardcoded in the backend, and there is no database. This keeps the focus on the core interaction between the frontend and backend.
- **Modern JavaScript**: The backend uses ES Modules (`import`/`export`) for modern, clean syntax. The `package.json` is configured with `"type": "module"` to support this.
- **Client-Side State**: All cart state is managed on the client-side within the React `App` component using the `useState` and `useEffect` hooks. For an application of this scale, a global state management library like Redux or Zustand would be overkill.
- **`localStorage` for Persistence**: To improve the user experience, the cart state is persisted in the browser's `localStorage`. This ensures the cart is not lost if the user accidentally refreshes the page.
- **No Real Authentication/Payment**: The checkout process is simulated. The backend receives the order and logs it to the console without processing any real payments or managing user accounts.
