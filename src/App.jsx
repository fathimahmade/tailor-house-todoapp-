
import React, { useState } from "react";
import TodoSection from "./todoapp.jsx";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("Gents");
  const [todos, setTodos] = useState([]);

  // Add todo
  const addTodo = (text) => {
    if (text=== "") return;
    const newTodo = {
      id: Date.now(),
      text,
      section: activeSection,
     
    };
    setTodos([...todos, newTodo]);
  };

  // Mark done/undone
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };
  // toggleTodo function- This function updates a todo's done status.
// When the user clicks a todo, it checks the id, flips its "done value
// (true , false or false ,true), and updates the todo list in React state.


  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Show only active section todos
  const filteredTodos = todos.filter(
    (t) => t.section === activeSection
  );
  



  return (
    <div className="app">
      <h1>🧵 Tailor House</h1>
      <p>Sections: Gents, Ladies, Kids</p>

      <div className="tabs">
        <button onClick={() => setActiveSection("Gents")}>Gents</button>
        <button onClick={() => setActiveSection("Ladies")}>Ladies</button>
        <button onClick={() => setActiveSection("Kids")}>Kids</button>
      </div>

      {/* Child component */}
      <TodoSection
        section={activeSection}
        todos={filteredTodos}
        addTodo={addTodo}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;
