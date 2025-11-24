import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, editTodo } from "./TodosSlice.js";
import { selectTodos, selectTodoCount } from "./selectors";

function TodoApp() {
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const dispatch = useDispatch();
  const todos = useSelector(selectTodos);
  const count = useSelector(selectTodoCount);

  const handleAdd = () => {
    if (text.trim() === "") return;
    dispatch(addTodo(text));
    setText("");
  };

  const handleSave = (id) => {
    if (editingText.trim() === "") return;
    dispatch(editTodo({ id, newText: editingText }));
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button style={{ marginLeft: "8px" }} onClick={handleAdd}>
          Add Task
        </button>
      </div>

      <p>Total Tasks: {count}</p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "10px" }}>
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button onClick={() => handleSave(todo.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button
                  style={{ marginLeft: "10px" }}
                  onClick={() => setEditingId(todo.id)}
                >
                  Edit
                </button>
                <button
                  style={{ marginLeft: "5px" }}
                  onClick={() => dispatch(deleteTodo(todo.id))}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
