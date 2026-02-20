import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/search?q=${query}`);
    }
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={{ color: "red", fontWeight: "bold" }}>
        NETFLIX
      </Link>

      <input
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>
      <button onClick={logout}>Logout</button>
    </nav>
  );
};

const navStyle = {
  display: "flex",
  gap: "10px",
  padding: "15px",
  backgroundColor: "black",
  color: "white",
};

export default Navbar;