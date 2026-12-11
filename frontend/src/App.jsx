import "./App.css";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import { ToastContainer } from "react-toastify";
import EditTodo from "./pages/EditTodo";
import Navbar from "./components/Navbar";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="flex px-4 py-10 justify-center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddTodo />} />
          <Route path="/edit/:id" element={<EditTodo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <ToastContainer autoClose={2000} />
      </main>
    </div>
  );
};

export default App;
