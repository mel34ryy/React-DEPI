import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faFacebookMessenger,
} from "@fortawesome/free-brands-svg-icons";
import {
  faBell,
  faHouse,
  faStore,
  faVideo,
  faGamepad,
  faUserGroup,
} from "@fortawesome/free-solid-svg-icons";
import user from "../assets/Ellipse 3.png";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg shadow-sm">
      <div className="container">
        <a className="navbar-brand" href="#">
          <FontAwesomeIcon icon={faFacebook} className="icon" />
        </a>
        <input type="search" placeholder="🔎 Search..." className="search" />
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 align-items-end gap-3">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                <FontAwesomeIcon icon={faHouse} className="icon" />
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                <FontAwesomeIcon icon={faStore} className="icon" />
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                <FontAwesomeIcon icon={faVideo} className="icon" />
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                <FontAwesomeIcon icon={faGamepad} className="icon" />
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                <FontAwesomeIcon icon={faUserGroup} className="icon" />
              </a>
            </li>
          </ul>
          <div className="info">
            <FontAwesomeIcon icon={faFacebookMessenger} className="icon" />
            <FontAwesomeIcon icon={faBell} className="icon" />
            <img src={user} alt="human" className="img-fluid img" />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
