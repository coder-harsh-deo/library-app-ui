import { NavLink } from "react-router-dom";
import "../../styles/global.css";

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: "🏠" },
  { label: "Books", to: "/api/books", icon: "📚" },
  { label: "Users", to: "/users", icon: "👥" },
  { label: "My Books", to: "/my-books", icon: "📖" },
  { label: "Settings", to: "/settings", icon: "⚙️" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-logo">L</span>
        <span className="sidebar-title">LibraryMS</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
