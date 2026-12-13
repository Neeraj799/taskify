import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTodo } from "../api/todoApi";
import { toast } from "react-toastify";
import { z } from "zod";
import { todoSchema } from "../validation/todoSchema";

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = todoSchema.safeParse({ title, description });
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});

    try {
      await createTodo(result.data);
      toast.success("Todo added successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add todo");
    }
  };

  return (
    <div className="space-y-2 w-140">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-blue-600">Add Todo</h2>

        <label htmlFor="title" className="text-sm text-zinc-300">
          Title
        </label>
        <input
          id="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          aria-invalid={!!errors.title}
          className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
        />
        {errors.title && (
          <p className="text-sm text-red-500">{errors.title[0]}</p>
        )}

        <label htmlFor="description" className="text-sm text-zinc-300">
          Description
        </label>
        <textarea
          id="description"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
          aria-invalid={!!errors.description}
          className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
        ></textarea>
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description[0]}</p>
        )}

        <button className="rounded-md bg-blue-600 py-2 hover:bg-blue-700">
          Add
        </button>
      </form>
    </div>
  );
};

export default AddTodo;
