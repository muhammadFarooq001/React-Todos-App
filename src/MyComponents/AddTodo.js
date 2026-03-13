import React, { useState } from "react";

function AddTodo(props) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = () => {
    if(!title || !description){
      alert("Title and Description cannot be empty");
      return;
    }
    props.onAdd(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{width:"400px"}}>
        
        <h2 className="text-center mb-4">Add a Todo</h2>

        <div className="mb-3">
          <label className="form-label">Todo Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Todo Description</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100" onClick={submit}>
          Add Todo
        </button>

      </div>
    </div>
  );
}

export default AddTodo;