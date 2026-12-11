import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTodo } from "../api/todoApi";
import { toast } from "react-toastify";

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await createTodo({ title, description });
      toast.success("Todo added successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add todo");
    }
  };

  return (
    <div className="space-y-2 w-140">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-blue-600">Add Todo</h2>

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
        ></textarea>

        <button className="rounded-md bg-blue-600 py-2 hover:bg-blue-700">
          Add
        </button>
      </form>
    </div>
  );
};

export default AddTodo;
