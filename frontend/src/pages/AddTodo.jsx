import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { createTodo, getAllTodos } from "../api/todoApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    try {
      await createTodo({
        title: title.trim(),
        description: description.trim(),
      });

      toast.success("Todo added successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to add todo");
    }
  };

  return (
    <div className="w-1/2 bg-blue-100 p-10">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-blue-600">Add todo</h2>

        <div className="flex flex-col gap-3">
          <label className="">Title</label>

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-md border border-blue-400 px-3 py-2"
          />
          {errors.title && (
            <p className="text-sm text-red-600">{errors.title}</p>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <label className="">Description</label>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-md border border-blue-400 px-3 py-2"
          ></textarea>
          {errors.description && (
            <p className="text-sm text-red-600">{errors.description}</p>
          )}
        </div>

        <button className="rounded-md bg-blue-600 py-2">Submit</button>
      </form>
    </div>
  );
};

export default AddTodo;
