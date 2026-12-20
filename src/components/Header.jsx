import { Link } from "react-router-dom";
import cscLogo from "../assets/logocsc.png";

function Header() {
  return (
    <header className="header">
      <Link className="brand" to="/">
        <img src={cscLogo} alt="KMR CSC Logo" className="csc-logo" />

        <div>
          <h2>KMR Village Services</h2>
          <p>Machanpalli Digital Help Centre</p>
        </div>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/all-services">Services</Link>
        <Link to="/students">Students</Link>
        <Link to="/blogs">Blogs</Link>
        <a href="/#updates">Updates</a>
        <Link to="/contact">Contact</Link>
        <Link to="/courses">Courses & Jobs</Link>
      </nav>
    </header>
  );
}

export default Header;