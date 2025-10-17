import { NavLink } from 'react-router-dom';
import reactLogo from '../../assets/react.svg';
import './header.css';

interface NavLink {
  to: string;
  label: string;
}

const navLinks: NavLink[] = [
  {
    to: '/',
    label: 'Home',
  },
  {
    to: '/contact',
    label: 'Contact',
  },
  {
    to: '/about',
    label: 'About',
  },
]

const Header = () => {
  return (
    <header>
      <nav className="header-nav">
        <div className="header-nav-logo">
          <img src={reactLogo} alt="react logo" />
        </div>
        <div className="header-nav-links">
        {navLinks.map((link) => (
          <NavLink 
            to={link.to} 
            key={link.to}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            {link.label}
          </NavLink>
        ))}
        </div>
      </nav>
    </header>
  )
}

export default Header;