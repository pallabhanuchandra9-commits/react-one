import '../App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">FutureTech Academy</div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#courses">Courses</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#login">Login</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
