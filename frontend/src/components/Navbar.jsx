import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-logo">Task<span>Flow</span></div>
      <div className="navbar-right">
        {user && (
          <>
            <span className="navbar-user">
              Hey, <strong>{user.name.split(' ')[0]}</strong>
            </span>
            <button className="btn btn-ghost" onClick={logout} style={{ padding: '7px 16px' }}>
              Sign out
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
