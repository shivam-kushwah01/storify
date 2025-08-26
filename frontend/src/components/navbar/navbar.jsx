import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './navbar.css';

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false); // auth state
  const navigate = useNavigate();

  // Check login state on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // true if token exists
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    alert(`Search submitted: ${searchTerm}`);
  };

  const handleSignUp = () => {
    navigate('/signup');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate('/home');
  };

  return (
    <>
      <nav className="nav" role="navigation" aria-label="Main navigation">
        <div className="innerDiv">
          <div className="logo" aria-label="Storify logo" role="img"></div>
          <div className="name"><h2>Storify</h2></div>
        </div>

        <form className="search" onSubmit={handleSearchSubmit}>
          <label htmlFor="nav-search" className="sr-only">Search Storify</label>
          <i className="ri-search-line" aria-hidden="true"></i>
          <input
            id="nav-search"
            type="text"
            placeholder="Search on Storify"
            value={searchTerm}
            onChange={handleSearchChange}
            aria-label="Search input"
            autoComplete="off"
          />
        </form>

        <div className="innerDiv">
          {isLoggedIn ? (
            <button className="logout btn" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <button className="signup btn" onClick={handleSignUp}>Sign Up</button>
              <button className="login btn" onClick={handleLogin}>Login</button>
            </>
          )}
        </div>
      </nav>

      <div className="nav-bottom" role="menubar" aria-label="Secondary navigation">
        <a href="/home" role="menuitem">Home</a>
        <a href="/explore" role="menuitem">Explore</a>
        <a href="/categories" role="menuitem">Categories</a>
        <a href="/post" role="menuitem">Write a Post</a>
        <a href="/profile" role="menuitem">User Profile</a>
      </div>
    </>
  );
}
