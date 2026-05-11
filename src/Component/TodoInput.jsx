import "./accordian.css";

function TodoInput({ text, addTask, setText }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };
  return (
    <div className="todo-input">
      <input
        value={text}
        type="text"
        placeholder="Add a task..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}

export default TodoInput;
