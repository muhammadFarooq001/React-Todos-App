import logo from './App.css';
import { Todos } from './MyComponents/Todos';
import Footer  from './MyComponents/Footer';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Summary from './MyComponents/Summary';
import Navbar from './MyComponents/Navbar';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", description: "Learn React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage the state of their applications efficiently.", completed: false },
    { id: 2, text: "Build a Todo App", description: "Build a simple Todo application using React.", completed: false },
    { id: 3, text: "Deploy the App", description: "Deploy the Todo application to a hosting platform.", completed: false }
  ]);

  const onAdd = (text, description) => {
    const newTodo = {
      id: Date.now(),
      text,
      description,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const onDelete = (todo) => {
    setTodos(todos.filter(t => t.id !== todo.id));
  };

  const changeStatus = (todo) => {
    const updatedTodos = todos.map(t => {
      if (t.id === todo.id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTodos(updatedTodos);
  };

  return (
    <Router>
      <Navbar /> {/* Add Navbar with links */}
      <Routes>
        <Route path="/" element={
          <>
            
            <Todos Todos={todos} onDelete={onDelete} onAdd={onAdd} changeStatus={changeStatus} />
            <Footer />
          </>
        } />
        <Route path="/summary" element={
          <>
            <Summary todos={todos} /> {/* Pass todos to Summary page */}
            <Footer />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;