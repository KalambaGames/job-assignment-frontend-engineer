import { Link, NavLink } from "react-router-dom";

function getNavLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive ? "nav-link active" : "nav-link";
}

export function Header() {
  return (
    <nav className="navbar navbar-light">
      <div className="container">
        <Link className="navbar-brand" to="/">
          conduit
        </Link>
        <ul className="nav navbar-nav pull-xs-right">
          <li className="nav-item">
            <NavLink className={getNavLinkClassName} to="/">
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className={getNavLinkClassName} to="/login">
              Sign in
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
