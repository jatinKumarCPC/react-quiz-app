import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <p>&copy; {currentYear} Dashboard Pro. All rights reserved.</p>
      <p>React + Redux Dashboard Application</p>
    </footer>
  );
};

export default Footer;