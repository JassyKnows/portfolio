import React, { useState } from 'react';

function Navigation() {
  const [visible, setVisible] = useState(false);
  const navItems = ['Home', 'Projects', 'Skills', 'Contacts'];
  const links = ['#Home', '#Projects', '#Skills', '#Contacts'];
  return (
    <div
      className="menuwrap"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <button className={`navbutton ${visible ? 'hidden' : ''}`}>☰</button>

      <div className={`navbar ${visible ? 'visible' : ''}`}>
        {navItems.map((item, index) => (
          <a href={links[index]} className="elements" key={index}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default Navigation;
