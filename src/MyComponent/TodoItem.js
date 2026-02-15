import React from "react";

export default function TodoItem({ todo, onDelete, onEdit }) {

  return (
    <div className="todo-card">

      {/* Tag */}
      <span className="todo-tag">{todo.tag || "General"}</span>

      {/* Title */}
      <h3 className="todo-title">{todo.title}</h3>

      {/* Description */}
      <p className="todo-desc">{todo.desc}</p>

      {/* Buttons */}
      <div className="todo-buttons">

        <button 
          className="edit-btn"
          onClick={() => onEdit(todo)}
        >
          ✏ Edit
        </button>

        <button 
          className="delete-btn"
          onClick={() => onDelete(todo)}
        >
          🗑 Delete
        </button>

      </div>

    </div>
  );
}
