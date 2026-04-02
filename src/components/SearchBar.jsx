import { useState } from "react";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) {
      setError("Search cannot be empty");
      return;
    }

    if (input.length < 2) {
      setError("Enter at least 2 characters");
      return;
    }

    setError("");
    onSearch(input);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default SearchBar;