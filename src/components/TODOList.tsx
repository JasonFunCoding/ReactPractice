// TodoApp.js
import {
  JSXElementConstructor,
  ReactElement,
  ReactNode,
  ReactPortal,
  useState,
} from "react";

// TodoItem component (receives props)
function TodoItem(props: { task: string }) {
  return <li>{props.task}</li>;
}

// Main App component
function TodoApp() {
  const [todos, setTodos] = useState(["Learn React", "Build a project"]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, input]); // Add new task to todos
      setInput(""); // Clear input
    }
  };

  return (
    <div>
      <h1>Todo List</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((task, index) => (
          <TodoItem key={index} task={task} />
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
