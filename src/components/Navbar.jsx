import { Link } from "react-router-dom";

export default function Navbar() {

  const closeNavbar = () => {
    const toggle = document.getElementById("navbarToggle");
    if (toggle && window.getComputedStyle(toggle).display !== "none") {
      toggle.click();
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">

      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          CABC Int'l
        </Link>

        <button
          id="navbarToggle"
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto">

            <li><Link className="nav-link" to="/" onClick={closeNavbar}>Home</Link></li>

            <li><Link className="nav-link" to="/about" onClick={closeNavbar}>About</Link></li>

            <li><Link className="nav-link" to="/history" onClick={closeNavbar}>History</Link></li>

            <li><Link className="nav-link" to="/founder" onClick={closeNavbar}>Founder</Link></li>

            <li><Link className="nav-link" to="/sermons" onClick={closeNavbar}>Sermons</Link></li>

            <li><Link className="nav-link" to="/contact" onClick={closeNavbar}>Contact</Link></li>

            <li><Link className="nav-link" to="/connect" onClick={closeNavbar}>Connect</Link></li>

            <li><Link className="nav-link" to="/giving" onClick={closeNavbar}>Giving</Link></li>

            <li><Link className="nav-link" to="/prayer" onClick={closeNavbar}>Prayer</Link></li>

            <li><Link className="nav-link" to="/events" onClick={closeNavbar}>Events</Link></li>

            <li><Link className="nav-link" to="/gallery" onClick={closeNavbar}>Gallery</Link></li>

            <li><Link className="nav-link" to="/join-us" onClick={closeNavbar}>JoinUs</Link></li>

          </ul>

        </div>

      </div>

    </nav>
  );
}