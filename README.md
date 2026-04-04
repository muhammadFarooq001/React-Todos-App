# Taskflow Studio - React Todo App

Taskflow Studio is a React-based todo management frontend connected to a secured backend API. It allows users to register, log in, create tasks, update task status, delete tasks, and view a productivity summary with charts and a task table.

## Features

- User authentication (Register / Login)
- Protected routes for dashboard and summary pages
- JWT token storage in localStorage
- Create new todos with title and description
- Delete existing todos
- Toggle task status between Pending and Completed
- Visual summary using Pie chart (Chart.js)
- Responsive UI with separate dashboard and summary views

## Tech Stack

- React 18
- React Router
- Chart.js + react-chartjs-2
- Create React App
- Fetch API for backend communication

## Backend API Requirement

This project expects a backend running at:

`http://localhost:5029`

Used endpoints include:

- `POST /api/Auth/register`
- `POST /api/Auth/login`
- `GET /api/Todo/GetAllTodos`
- `POST /api/Todo`
- `PUT /api/Todo/updateStatus/{id}?status=...`
- `DELETE /api/Todo/deleteTodo/{id}`

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the app

```bash
npm start
```

The app will run on:

`http://localhost:3000`

## Available Scripts

In the project directory, you can run:

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects CRA configuration (irreversible)

## Project Structure

- `src/MyComponents/AddTodo.js` - Add new tasks
- `src/MyComponents/Todos.js` - Task list view
- `src/MyComponents/TodoItem.js` - Single task card/actions
- `src/MyComponents/Summary.js` - Stats, chart, and summary table
- `src/MyComponents/Login.js` - Login screen
- `src/MyComponents/Register.js` - Registration screen
- `src/MyComponents/Navbar.js` - Navigation and logout action

## Notes

- Ensure backend CORS allows requests from `http://localhost:3000`.
- User session depends on a valid JWT token from the login endpoint.
