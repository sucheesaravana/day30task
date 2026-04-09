import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, toggleComplete, deleteTodo }) {

  // ✅ 1. Count incomplete tasks
  const incompleteCount = todos.filter(todo => !todo.completed).length;

  return (
    <div>
      <h3>Incomplete Tasks: {incompleteCount}</h3>

      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;