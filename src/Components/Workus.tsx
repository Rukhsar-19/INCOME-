import React from "react";
import "../Styles/Workus.css";
import light from "../Assests/light.webp";
import coin from "../Assests/coin.webp";
import heart from "../Assests/heart.webp";

const Workus = () => {
  return (
    <section className="workus main-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <p className="coopc-head">
              Reasons to <span className="coopc-color">Work with Us!</span>
            </p>
          </div>
          <div className="col-lg-6">
            <p className="coopc-content">
              Join us and discover how CoopC is your gateway to global
              Cooperative Universal Income Replacement and financial
              empowerment.
            </p>
          </div>
          <div className="row">
            <div className="coopc-parent">
          <div className="col-lg-4">
            <div className="reasons-box">
              <div className="div">
              <img src={light} width={40} />
              </div>
              <div className="reasons-info">
                <p className="reasons-head">Do It With Friends & Family</p>
                <div className="circle-arrow">
                  <i className="ri-arrow-right-up-line"></i>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="reasons-box  reasons-color">
              <img src={coin} width={40} />
              <div className="reasons-allinfo">
                <p className="reasons-head">Earn Incredible Daily Income</p>
                <p className="reasons-content">
                  Experience a powerful, predictable income
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="reasons-box  reasons-color">
              <img src={heart} width={40} />
              <div className="reasons-allinfo">
                <p className="reasons-head">Help End Global Poverty</p>
                <p className="reasons-content">Be part of something bigger.</p>
              </div>
            </div>
          </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workus;
