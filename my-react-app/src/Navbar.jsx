import './Navbar.css';

function Navbar({ isLoggedIn, username }) {
  // If the user is logged in
  if (isLoggedIn) {
    return (
      <nav className="navbar">
        <div className="navbar-logo">⚛️</div>
        <div className="navbar-links">
          <span className="welcome">Welcome {username}</span>
          <button>Profile</button>
          <button>Logout</button>
        </div>
      </nav>
    );
  }

  // If the user is NOT logged in
  else {
    return (
      <nav className="navbar">
        <div className="navbar-logo">⚛️</div>
        <div className="navbar-links">
          <button>Login</button>
          <button>Sign Up</button>
        </div>
      </nav>
    );
  }
}

export default Navbar;
