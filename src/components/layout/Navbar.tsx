import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-content">
        <div className="navbar-title">LibraryMS</div>
        <div className="navbar-actions">
          <button className="navbar-btn" onClick={() => navigate("/dashboard")}>Dashboard</button>
          <button className="navbar-btn" onClick={() => navigate("/books")}>Books</button>
          <button className="navbar-btn logout" onClick={logout}>Logout</button>
          <span className="navbar-user">Harshal</span>
        </div>
      </div>
    </header>
  );
}