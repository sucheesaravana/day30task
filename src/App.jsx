import React, { useState } from "react";
import TodoList from "./TodoList";
import TodoForm from "./TodoForm";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false, priority: "Low" },
    { id: 2, text: "Build Todo App", completed: false, priority: "Medium" },
    { id: 3, text: "Master Hooks", completed: true, priority: "High" }
  ]);

  // ➤ Add Todo (with priority)
  const addTodo = (text, priority) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      priority
    };
    setTodos([...todos, newTodo]);
  };

  // ➤ Toggle complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // ➤ Delete single
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // ✅ 7. Mark All Complete
  const markAllComplete = () => {
    setTodos(todos.map(todo => ({ ...todo, completed: true })));
  };

  // ✅ 10. Clear Completed
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // ✅ 9. Check if any incomplete exists
  const hasIncomplete = todos.some(todo => !todo.completed);

  return (
    <div style={styles.container}>
      <h1>Todo App</h1>

      <TodoForm addTodo={addTodo} />

      {/* ✅ 9. Conditional Button */}
      {hasIncomplete && (
        <button onClick={markAllComplete} style={styles.markAllBtn}>
          Mark All Done
        </button>
      )}

      <button onClick={clearCompleted} style={styles.clearBtn}>
        Clear Completed
      </button>

      <TodoList
        todos={todos}
        toggleComplete={toggleComplete}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "auto",
    textAlign: "center",
    fontFamily: "Arial"
  },
  markAllBtn: {
    margin: "10px",
    padding: "8px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  clearBtn: {
    margin: "10px",
    padding: "8px",
    background: "#f44336",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default App;