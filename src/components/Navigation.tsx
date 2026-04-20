import { Link } from 'react-router-dom';
import '../styles/Navigation.css';

export const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🏢 Department Management
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/departments" className="nav-link">
              Departments
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
