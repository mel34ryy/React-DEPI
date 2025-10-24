import Request from "./Request";
import human1 from "../assets/Ellipse 3.png";
import human2 from "../assets/human2.png";
import human3 from "../assets/human3.png";
import {
  faVideo,
  faMagnifyingGlass,
  faEllipsis,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Contact from "./Contact";

export default function RightSidebar() {
  return (
    <div className="col-md-3 p-3">
      <div className="requests">
        <div className="header d-flex justify-content-between">
          <p>Friendship requests</p>
          <p>
            <a style={{ textDecoration: "none" }} href="#">
              See all
            </a>
          </p>
        </div>
        <Request src={human1}>Guy Hawkins</Request>
        <Request src={human2}>Bessie Cooper</Request>
      </div>
      <div className="contacts">
        <div className="header d-flex justify-content-between">
          <p className="m-0 fw-bolder">Contacts</p>
          <div className="icons">
            <FontAwesomeIcon icon={faVideo} />
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <FontAwesomeIcon icon={faEllipsis} />
          </div>
        </div>
        <div className="contacts mt-3">
          <Contact src={human1}>Albert Flores</Contact>
          <Contact src={human2}>Jane Cooper</Contact>
          <Contact src={human3}>Islam Ali</Contact>
        </div>
      </div>
    </div>
  );
}
