import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Navbar.css";

const Navbar: React.FC = () => {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">Epidemic Simulator</div>
      <ul className="navbar-links">
        <li>
          <Link to="/users">Users</Link>
        </li>
        <li>
          <Link to="/simulations">Simulations</Link>
        </li>
      </ul>
      <div className="navbar-user">
        <span>{user?.name}</span>
        <button onClick={handleLogout} className="navbar-logout">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
