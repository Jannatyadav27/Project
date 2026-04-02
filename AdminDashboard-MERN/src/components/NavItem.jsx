import React from 'react'
import { Link } from 'react-router-dom';

const NavItem = ({ icon, label, route, active = false, onClick, children }) => (
  <>
    <Link 
      to={route}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-bg1 hover:text-text1 pl-12
        ${active ? 'bg-bg1 text-text1' : ''}`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </Link>
      {children}
  </>
);

export default NavItem