import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTodo, updateTodo } from "../api/todoApi";
import { toast } from "react-toastify";

const EditTodo = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchTodo(id);
  }, [id]);

  const fetchTodo = async (id) => {
    try {
      const res = await getTodo(id);

      setTitle(res.data.todo.title);
      setDescription(res.data.todo.description);
    } catch (error) {
      toast.error("Todo not found");
      navigate("/");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateTodo(id, { title, description });

      toast.success("Todo updated successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update todo");
    }
  };

  return (
    <div className="space-y-2 w-140">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Edit Todo</h2>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
          required
        />

        <button className="rounded-md bg-blue-600 py-2 hover:bg-blue-700">
          Save
        </button>
      </form>
    </div>
  );
};

export default EditTodo;
