import React from "react";
import { Link } from "react-router-dom";
import { FaUserCheck } from "react-icons/fa";
const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-success" data-bs-theme="dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Navbar
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link " aria-current="page" to="/">
                  CounterApp
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/flipkart">
                  Flipkart
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/noteapp">
                  NoteApp
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/card">
                  Card
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <button className="btn btn-info">
                <FaUserCheck/>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
