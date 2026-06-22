import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ search, setsearch }) {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black fixed-top shadow">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3 text-danger" to="/">
          🎬 MovieHub
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Menu */}
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/movies">
                Movies
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/tvshow">
                TV Shows
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/upcoming">
                Upcoming
              </Link>
            </li>
          </ul>

          {/* Search */}
          <form className="d-flex me-3">
            <input
              className="form-control"
              type="text"
              placeholder="Search Keyword..."
              value={search}
              onChange={(e) => {
                setsearch(e.target.value);
                navigate("/searching");
              }}
            />
          </form>

          {/* Login */}
          <Link to="/login" className="btn btn-danger rounded-pill px-4">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
