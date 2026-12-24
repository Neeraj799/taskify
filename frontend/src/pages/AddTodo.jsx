import React, { useState } from "react";
import { toast } from "react-toastify";
import { createTodo } from "../api/todoApi";
import { useNavigate } from "react-router-dom";

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      setErrors({
        title: !title ? "Title is required" : "",
        description: !description ? "Description is required" : "",
      });
      return;
    }

    try {
      const res = await createTodo({ title, description });

      toast.success("Todo added successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message || "Failed to add todo");
    }
  };

  return (
    <div className="w-1/2 bg-blue-100 p-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-blue-600">Add todo</h2>

        <div className="flex flex-col gap-3">
          <label className="">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="rounded-md border border-blue-400 px-3 py-2"
          />
        </div>
        {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}

        <div className="flex flex-col gap-3">
          <label className="">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="rounded-md border border-blue-400 px-3 py-2"
          />
        </div>
        {errors.description && (
          <p className="text-sm text-red-600">{errors.description}</p>
        )}

        <button className="rounded-md border border-blue-400 px-3 py-2 text-white bg-blue-500 hover:cursor-pointer">
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddTodo;
