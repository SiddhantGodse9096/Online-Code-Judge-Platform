import { Link, useNavigate } from 'react-router-dom';
import { getUser, isLoggedIn, logout } from '../services/authService';

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar-custom">
      <Link className="navbar-brand-custom" to="/">
        {'<'}Code<span>Judge</span>{' />'}
      </Link>
      <div className="nav-links">
        {isLoggedIn() ? (
          <>
            <Link to="/profile" style={{ textDecoration: 'none' }}><span className="nav-username">👤 {user?.username}</span></Link>
            <Link className="btn-outline-custom" to="/problems">Problems</Link>
            <button className="btn-danger-custom" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="btn-outline-custom" to="/login">Login</Link>
            <Link className="btn-gradient" to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
