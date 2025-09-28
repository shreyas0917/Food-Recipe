import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './NavLink.css';

function NavLink({ to, children, onClick }) {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to);
  
  const handleClick = (e) => {
    if (onClick) {
      onClick();
    }
  };
  
  return (
    <Link
      to={to}
      className={isActive ? 'link active' : 'link'}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}

export default NavLink;

