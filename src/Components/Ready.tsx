import React from "react";
import "../Styles/Ready.css";
import pic from "../Assests/pic.webp";
const Ready = () => {
  return (
    <section className="ready main-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="ready-info">
              <img src={pic} />
              <div className="build-txt">
                <p className="build-head">
                  Ready to Build Your Daily Income and Impact the World?
                </p>
                <p className="build-para">
                  Whether you're starting fresh, cleaning up years of chaos, or
                  ready to scale with confidence—Prospera is here to walk with
                  you, not over you.
                </p>
                <div className="ready-btn">
                  <button className="getstart">
                    {" "}
                    <span className="btn-txt">GET STARTED</span>
                    <div className="circle-arrow">
                      <i className="ri-arrow-right-up-line"></i>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ready;
