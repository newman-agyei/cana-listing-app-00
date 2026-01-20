
import React from "react";

const Header: React.FC = () => {
  return (
    <header>
      <div>Logo</div>
      <input type="text" placeholder="Search..." />
      <nav>
        <ul>
          <li>Rooms</li>
          <li>Mansion</li>
          <li>Countryside</li>
        </ul>
      </nav>
      <div>
        <button>Sign In</button>
        <button>Sign Up</button>
      </div>
    </header>
  );
};

export default Header;

