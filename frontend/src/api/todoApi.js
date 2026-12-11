import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:4800/api/todo",
})

export const getAllTodo = () => api.get("/");
export const getTodo = (id) => api.get(`/${id}`);
export const createTodo = (todo) => api.post("/", todo);
export const updateTodo = (id, todo) => api.patch(`/${id}`, todo)
export const deleteTodo = (id) => api.delete(`/${id}`);
