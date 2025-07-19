import React from 'react';
import { FaBell } from 'react-icons/fa';

const Topbar = () => {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4 py-3">
      <form className="d-flex w-50">
        <input className="form-control me-2" type="search" placeholder="Search..." />
      </form>
      <div className="d-flex align-items-center">
        <FaBell className="me-3" />
        <div className="dropdown">
          <button
            className="btn btn-sm btn-light dropdown-toggle"
            type="button"
            id="userMenu"
            data-bs-toggle="dropdown"
            aria-expanded="false">
            Kalyani Kumar
          </button>
          <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
            <li><a className="dropdown-item" href="#">Profile</a></li>
            <li><a className="dropdown-item" href="#">Logout</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Topbar;