import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGear,
  faBell,
  faVideo,
  faBookmark,
  faImages,
} from "@fortawesome/free-solid-svg-icons";
import { faFacebookMessenger } from "@fortawesome/free-brands-svg-icons";
import Shortcut from "./Shortcut";
import shortcut1 from "../assets/shortcut01.png";
import shortcut2 from "../assets/shortcut02.png";
import shortcut3 from "../assets/shortcut03.png";
import shortcut4 from "../assets/shortcut04.png";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar p-3 col-md-3">
      <button className="btn btn-primary ms-5 mb-5">Create New</button>
      <div className="links d-flex flex-column align-items-start">
        <a
          href="#"
          className="sidebar-icon mb-4 d-flex gap-2 align-items-center"
        >
          <FontAwesomeIcon icon={faVideo} />
          <span>Watch</span>
        </a>
        <a
          href="#"
          className="sidebar-icon mb-4 d-flex gap-2 align-items-center"
        >
          <FontAwesomeIcon icon={faBookmark} />
          <span>Bookmark</span>
        </a>
        <a
          href="#"
          className="sidebar-icon mb-4 d-flex gap-2 align-items-center"
        >
          <FontAwesomeIcon icon={faImages} />
          <span>Pages</span>
        </a>
        <a
          href="#"
          className="sidebar-icon mb-4 d-flex gap-2 align-items-center"
        >
          <FontAwesomeIcon icon={faFacebookMessenger} />
          <span>Messenger</span>
        </a>
      </div>
      <div>
        <p>Your Shortcuts</p>
        <div className="shortcuts">
          <Shortcut src={shortcut1}>Elzero Web School</Shortcut>
          <Shortcut src={shortcut2}>UI / UX Designers & Developers</Shortcut>
          <Shortcut src={shortcut3}>Learn UI UX Arab</Shortcut>
          <Shortcut src={shortcut4}>UX & UI DESIGNER COMMUNITY</Shortcut>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
