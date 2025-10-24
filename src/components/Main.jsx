import "./Main.css";
import Story from "./Story";
import story1 from "../assets/storymaker.png";
import human1 from "../assets/Ellipse 3.png";
import story2 from "../assets/story1.png";
import human2 from "../assets/human2.png";
import story3 from "../assets/story2.png";
import human3 from "../assets/human3.png";
import story4 from "../assets/story3.png";
import human4 from "../assets/human4.png";
import post from "../assets/post.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faVideo,
  faImages,
  faFaceSmile,
} from "@fortawesome/free-solid-svg-icons";

function Main() {
  return (
    <div className="main-div col-12 col-md-6 pt-4">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-12 overflow-auto">
            <div
              className="d-flex flex-nowrap gap-3 mb-3"
              style={{ minWidth: "100%" }}
            >
              <Story src1={story1} src2={human1}>
                Jenny Wilson
              </Story>
              <Story src1={story2} src2={human2}>
                Islam Ali
              </Story>
              <Story src1={story3} src2={human3}>
                Islam Ali
              </Story>
              <Story src1={story4} src2={human4}>
                Islam Ali
              </Story>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="post bg-white rounded p-3 shadow-sm">
              <div className="d-flex align-items-center pb-3 border-bottom">
                <div className="img me-2">
                  <img src={human1} alt="human" className="rounded-circle" />
                </div>
                <input
                  type="text"
                  className="form-control rounded-pill"
                  placeholder="What's on your mind, Jenny"
                />
              </div>
              <div className="icons d-flex flex-wrap justify-content-evenly align-items-center mt-3">
                <div className="d-flex gap-2 align-items-center p-2">
                  <FontAwesomeIcon icon={faVideo} className="icon" />
                  <span className="d-none d-sm-inline">Live video</span>
                </div>
                <div className="d-flex gap-2 align-items-center p-2">
                  <FontAwesomeIcon icon={faImages} className="icon" />
                  <span className="d-none d-sm-inline">Photo/video</span>
                </div>
                <div className="d-flex gap-2 align-items-center p-2">
                  <FontAwesomeIcon icon={faFaceSmile} className="icon" />
                  <span className="d-none d-sm-inline">Feeling/activity</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row mt-3">
          <div className="col-12">
            <div className="posts bg-white rounded shadow-sm">
              <div className="p-3 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                  <div className="img">
                    <img src={human3} alt="human" className="rounded-circle" />
                  </div>
                  <div className="name">
                    <p className="m-0 fw-bold">Albert Flores</p>
                    <p className="m-0 small text-muted">
                      2 d <span>🌍</span>
                    </p>
                  </div>
                </div>
                <div className="dots fs-4">...</div>
              </div>
              <div className="img">
                <img src={post} alt="post" className="img-fluid w-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
