import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { id: 1, path: '/dashboard/home', icon: 'fas fa-home', label: 'Home' },
    { id: 2, path: '/dashboard/data', icon: 'fas fa-database', label: 'Data' },
    { id: 3, path: '/dashboard/quiz', icon: 'fas fa-question-circle', label: 'Quiz' },
    { id: 4, path: '/dashboard/manage', icon: 'fas fa-edit', label: 'Manage Data' },
    { id: 5, path: '/dashboard/qa', icon: 'fas fa-question', label: 'Q&A' }
  ];

  return (
    <aside className="sidebar">
      <nav>
        <ul className="sidebar-nav">
          {navItems.map(item => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className={({ isActive }) => 
                  isActive ? 'nav-item active' : 'nav-item'
                }
              >
                <i className={item.icon}></i>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;