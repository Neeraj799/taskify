import "./App.css";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import { ToastContainer } from "react-toastify";
import EditTodo from "./pages/EditTodo";

function App() {
  return (
    <main className="min-h-screen flex bg-black px-4 py-2 justify-center">
      <div className="mx-auto max-w-xl ">
        <div>
          <Link
            to="/"
            className="flex w-full justify-center py-6 text-3xl font-bold text-blue-600"
          >
            Taskify
          </Link>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddTodo />} />
          <Route path="/edit/:id" element={<EditTodo />} />
          {/* <Route path="*" element={<Notfound />} /> */}
        </Routes>
      </div>

      <ToastContainer autoClose={2000} />
    </main>
  );
}

export default App;
