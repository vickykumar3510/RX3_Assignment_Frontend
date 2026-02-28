import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <main className="container-fluid">
    <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
      <div className="container">
        <Link className="navbar-brand" to="/studentview">
          Student Management System
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link className="nav-link" to="/studentview">
                Students
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/classview">
                Classes
              </Link>
            </li>

                        <li className="nav-item">
              <Link className="nav-link" to="/teacherview">
                Teacher
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/schoolview">
                School
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
    </main>
  );
};

export default Navbar;