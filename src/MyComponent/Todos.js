import React from "react";
import TodoItem from "./TodoItem"
export default function Todos(props) {
  return (
    <div className="todo-container">
      <h2 className="text-center mb-4">Todos List</h2>

      {props.todos.length === 0
        ? "No tasks yet! Add something and start achieving your goals."
        : props.todos.map((todo) => {
            return (
              <TodoItem
                todo={todo}
                key={todo.sno}
                onDelete={props.onDelete}
                onEdit={props.onEdit}
              />
            );
          })}
    </div>
  );
}
