import { useState, useEffect } from "react";
import "./accordian.css";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodo] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (!text.trim()) return;

    setTodo((prev) => [...prev, { id: Date.now(), text, done: false }]);

    setText("");
  };

  const deleteTask = (id) => {
    setTodo((prev) => prev.filter((todo) => todo.id !== id));
  };
  const toggleTask = (id) => {
    setTodo((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };
  return (
    <div className="todo-app">
      <h1>Todo List</h1>
      <TodoInput addTask={addTask} text={text} setText={setText} />
      <TodoList todos={todos} deleteTask={deleteTask} toggleTask={toggleTask} />
    </div>
  );
}

export default TodoApp;
