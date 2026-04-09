import React from "react";

function TodoItem({ todo, toggleComplete, deleteTodo }) {

  // ✅ 6. Conditional Styling based on priority
  const getBackgroundColor = () => {
    switch (todo.priority) {
      case "High":
        return "#ffcccc"; // light red
      case "Medium":
        return "#fff3cd"; // light yellow
      default:
        return "#d4edda"; // light green
    }
  };

  return (
    <div style={{
      ...styles.item,
      backgroundColor: getBackgroundColor()
    }}>
      {/* ✅ 5. Show priority */}
      <span
        onClick={() => toggleComplete(todo.id)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {todo.text} ({todo.priority})
      </span>

      <button onClick={() => deleteTodo(todo.id)}>❌</button>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    margin: "5px",
    borderRadius: "5px"
  }
};

export default TodoItem;