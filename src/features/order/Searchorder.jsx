import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Searchorder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Search Order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-28 rounded-full bg-lime-100 px-3 py-1 text-sm transition-all duration-300 placeholder:text-xs placeholder:text-slate-800 focus:outline-none focus:ring focus:ring-lime-600 focus:ring-opacity-50 sm:w-64 sm:focus:w-72"
      ></input>
    </form>
  );
}

export default Searchorder;
