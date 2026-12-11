import React from "react";
import { Link } from "react-router-dom";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
          className="h-5 w-5 accent-blue-600"
        />

        <div className="flex-1">
          <p
            className={
              todo.completed ? "text-zinc-500 line-through" : "font-medium"
            }
          >
            {todo.title}
          </p>
          <p className="text-sm text-zinc-400">{todo.description}</p>
        </div>

        <Link
          to={`/edit/${todo._id}`}
          className="rounded-md bg-zinc-700 px-3 py-1 text-sm hover:bg-zinc-600"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(todo._id)}
          className="rounded-md bg-red-600 px-3 py-1 text-sm hover:bg-red-700"
        >
          Delete
        </button>
      </li>
  );
};

export default TodoItem;
