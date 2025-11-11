import React, { useState } from "react";

function TodoSection({ section, todos, addTodo, toggleTodo, deleteTodo }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    addTodo(input, section);
    setInput("");
  };

  return (
    <div className="section">
      <h2>{section} Section</h2>
      {/* GENTS ,WOMEN OR KID */}

      <div className="add-todo">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Add item for ${section}`}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-text">No items in this section yet.</p>
        ) : (
          todos.map((todo) => (
            <li key={todo.id}>
              <span
                onClick={() => toggleTodo(todo.id)}
               
              >
                {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default TodoSection;

