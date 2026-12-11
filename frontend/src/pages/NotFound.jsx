import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="text-center">
      <p className="mb-4 text-zinc-400">Page not found</p>
      <Link to="/" className="text-blue-500 hover:underline">
        Go home
      </Link>
    </div>
  );
};

export default NotFound;
