import "./App.css";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import { ToastContainer } from "react-toastify";
import EditTodo from "./pages/EditTodo";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="min-h-screen flex bg-black px-4 py-2 justify-center">
        <div className="mx-auto max-w-xl py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddTodo />} />
            <Route path="/edit/:id" element={<EditTodo />} />
            {/* <Route path="*" element={<Notfound />} /> */}
          </Routes>
        </div>

        <ToastContainer autoClose={2000} />
      </main>
    </div>
  );
}

export default App;
