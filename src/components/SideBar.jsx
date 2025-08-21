import React from "react";
import { Link } from "react-router-dom";
import "../App.css";  

function Sidebar() {
  return (
    <div className="sidebar">
      <Link to="/home">
        <span className="material-icons">home</span>
        <span className="label">Home</span>
      </Link>
      <Link to="/profile">
        <span className="material-icons">person</span>
        <span className="label">Profile</span>
      </Link>
      <Link to="/settings">
        <span className="material-icons">settings</span>
        <span className="label">Settings</span>
      </Link>
      <Link to="/about">
        <span className="material-icons">info</span>
        <span className="label">About</span>
      </Link>
      <Link to="/logout">
        <span className="material-icons">logout</span>
        <span className="label">Logout</span>
      </Link>
    </div>
  );
}

export default Sidebar;
