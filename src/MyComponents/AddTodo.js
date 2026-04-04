import React, { useState } from "react";
import "./AddTodo.css";

function AddTodo(props) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = async () => {
    if (!title || !description) {
      alert("Title and Description cannot be empty");
      return;
    }

    await props.onAdd(title, description);

    setTitle("");
    setDescription("");
  };

  return (
    <section className="add-panel reveal-up" aria-label="Add todo form">
      <div className="add-panel-head">
        <h2>Create Task</h2>
        <p>Capture priorities and keep momentum.</p>
      </div>

      <div className="field-group">
        <label className="field-label">Title</label>
        <input
          type="text"
          className="field-input"
          placeholder="Ship dashboard redesign"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label className="field-label">Description</label>
        <input
          type="text"
          className="field-input"
          placeholder="Detail what should be delivered"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button className="primary-btn" onClick={submit}>
        Add Task
      </button>
    </section>
  );
}

export default AddTodo;