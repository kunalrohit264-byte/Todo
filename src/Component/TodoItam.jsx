function TodoItem({ id, text, deleteTask, done, toggleTask }) {
  return (
    <li className={`todo-item ${done ? "complete__task" : ""}`}>
      <input type="checkbox" checked={done} onChange={() => toggleTask(id)} />
      <span>{text}</span>
      <button onClick={() => deleteTask(id)}>✕</button>
    </li>
  );
}
export default TodoItem;
