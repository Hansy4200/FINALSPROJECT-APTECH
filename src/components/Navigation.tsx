import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import '../styles/Navigation.css';

export const Navigation = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { currentUser } = context;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📋 Management System
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/departments" className="nav-link">
              Departments
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/issues" className="nav-link">
              Issues
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/work-orders" className="nav-link">
              Work Orders
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/admin" className="nav-link">
              Admin
            </Link>
          </li>
        </ul>
        <div className="nav-user">
          {currentUser ? (
            <span className="user-badge">{currentUser.name} ({currentUser.role})</span>
          ) : (
            <span className="user-badge">No User Selected</span>
          )}
        </div>
      </div>
    </nav>
  );
};
