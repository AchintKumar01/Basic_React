import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeTodo,
  updateTodo
} from "../features/todo/todoSlice";

function Todos() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  return (
    <ul className="mt-6 space-y-3">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between bg-zinc-800 px-4 py-2 rounded"
        >
          {editId === todo.id ? (
            <input
              className="bg-gray-700 text-white px-2 rounded"
              value={editText}
              onChange={(e) =>
                setEditText(e.target.value)
              }
            />
          ) : (
            <span className="text-white">
              {todo.text}
            </span>
          )}

          <div className="space-x-2">
            <button
              onClick={() => {
                if (editId === todo.id) {
                  // ✅ id stays SAME
                  dispatch(
                    updateTodo({
                      id: todo.id,
                      text: editText
                    })
                  );
                  setEditId(null);
                } else {
                  setEditId(todo.id);
                  setEditText(todo.text);
                }
              }}
              className="px-3 py-1 bg-blue-500 rounded"
            >
              {editId === todo.id ? "Save" : "Edit"}
            </button>

            <button
              onClick={() =>
                dispatch(removeTodo(todo.id))
              }
              className="px-3 py-1 bg-red-500 rounded"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Todos;
