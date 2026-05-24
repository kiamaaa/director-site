import { Link } from "react-router-dom"; 

function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">HOME</Link>
      <Link to="/directors" className="nav-link">ALL DIRECTORS</Link>
      <Link to="/adddirector" className="nav-link">ADD DIRECTORS</Link>
    </nav>
  );
}

export default NavBar;