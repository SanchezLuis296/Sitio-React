import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Bienvenidos al mundo de King</Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/biografia">Biografía</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/novelas">Libros</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/adaptaciones">Adaptaciones al Cine</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}