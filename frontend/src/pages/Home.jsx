import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import { getAllTodo, updateTodo, deleteTodo } from "../api/todoApi";
import { Link } from "react-router-dom";

const Home = () => {
  const [todo, setTodo] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await getAllTodo();
      setTodo(res.data.todo);
    } catch (error) {
      toast.error("Failed to load todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleToggle = async (todo) => {
    try {
      await updateTodo(todo._id, { completed: !todo.completed });
      fetchTodos();
    } catch (error) {
      toast.error("Failed to update todo");
    }
  };

  const confirmDelete = async (id) => {
    try {
      await deleteTodo(id);
      toast.success("Todo deleted");
      fetchTodos();
    } catch {
      toast.error("Failed to delete todo");
    }
  };

  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>Delete this todo?</p>
          <div className="mt-2 flex gap-2">
            <button
              onClick={() => {
                closeToast();
                confirmDelete(id);
              }}
              className="rounded-md bg-red-600 px-3 py-1 text-sm text-white"
            >
              Delete
            </button>
            <button
              onClick={closeToast}
              className="rounded-md bg-zinc-600 px-3 py-1 text-sm text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      { autoClose: false, closeOnClick: false },
    );
  };

  if (todo?.length === 0) {
    return <p className="text-center text-zinc-400">No todos yet.</p>;
  }

  return (
    <div>
      <ul className="space-y-2 w-140">
        {todo.map((todo) => (
          <li
            key={todo._id}
            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo)}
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
              onClick={() => handleDelete(todo._id)}
              className="rounded-md bg-red-600 px-3 py-1 text-sm hover:bg-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
