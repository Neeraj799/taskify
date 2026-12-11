import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import { getAllTodo, updateTodo, deleteTodo } from "../api/todoApi";
import TodoItem from "../components/TodoItem";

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
          <TodoItem
            key={todo._id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
};

export default Home;
