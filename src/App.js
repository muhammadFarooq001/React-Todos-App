import './App.css';
import { Todos } from './MyComponents/Todos';
import Footer from './MyComponents/Footer';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Summary from './MyComponents/Summary';
import Navbar from './MyComponents/Navbar';
import Login from './MyComponents/Login';
import Register from './MyComponents/Register';

function App() {

  const API_URL = "http://localhost:5029/api/Todo";

  
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  // ✅ Todos from API
  const [todos, setTodos] = useState([]);

  // ✅ Fetch Todos
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(API_URL + "/GetAllTodos", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        if (!res.ok) {
          throw new Error(`Fetch failed (${res.status})`);
        }

        const data = await res.json();
        setTodos(data);

      } catch (err) {
        console.error("Error fetching todos:", err);
      }
    };

    if (isAuthenticated) {
      fetchTodos();
    }
  }, [isAuthenticated]);

  // ✅ Login
  const handleLoginSuccess = (data) => {
    localStorage.setItem("token", data.token);
    console.log("\nLogin Success:", data.token);
    setIsAuthenticated(true);
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  // ✅ Add Todo (API)
  const onAdd = async (text, description) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ text, description })
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Add failed (${res.status}): ${errorText || "Bad Request"}`);
      }

      const newTodo = await res.json();
      setTodos([...todos, newTodo]);

    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // ✅ Delete Todo (API)
  const onDelete = async (todo) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL + "/deleteTodo"}/${todo.id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Delete failed (${res.status}): ${errorText || "Bad Request"}`);
      }

      setTodos(todos.filter(t => t.id !== todo.id));

    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  // ✅ Update Status (API)
  const changeStatus = async (todo, nextStatus) => {
    try {
      const token = localStorage.getItem("token");
      const currentStatus = typeof todo.status === "string"
        ? todo.status
        : (todo.completed ? "Completed" : "Pending");
      const statusText = nextStatus || (currentStatus === "Completed" ? "Pending" : "Completed");

      const res = await fetch(`${API_URL + "/updateStatus"}/${todo.id}?status=${encodeURIComponent(statusText)}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Update failed (${res.status}): ${errorText || "Bad Request"}`);
      }

      const savedTodo = await res.json().catch(() => ({
        ...todo,
        status: statusText,
        completed: statusText === "Completed"
      }));

      setTodos(todos.map(t =>
        t.id === todo.id ? savedTodo : t
      ));

    } catch (err) {
      console.error("Error updating todo:", err);
      alert("Could not update status. Please check API validation and try again.");
    }
  };

  return (
    <Router>
      <div className="app-shell">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />

        <main className="app-main">
          <Routes>

            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <Todos
                    Todos={todos}
                    onDelete={onDelete}
                    onAdd={onAdd}
                    changeStatus={changeStatus}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            <Route
              path="/summary"
              element={
                isAuthenticated ? (
                  <Summary todos={todos} />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            <Route
              path="/login"
              element={<Login onLoginSuccess={handleLoginSuccess} />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;