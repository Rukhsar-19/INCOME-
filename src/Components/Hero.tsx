import React from "react";
import "../Styles/Hero.css";
import homeback from "../Assests/homeback.webp";
import herologo1 from "../Assests/herologo1.webp";
import herologo2 from "../Assests/herologo2.webp";
import herologo3 from "../Assests/herologo3.webp";
import herologo4 from "../Assests/herologo4.webp";
const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="hero-background">
              <div className="hero-txt">
                <p className="hero-head">
                  Daily Income Through Cooperative
                  <span className="hero-color">Crowdfunding</span>
                </p>
                <h2 className="hero-content">
                  Join a global system that helps you pay bills, crush debt, and
                  support causes — while building sustainable income for life.
                </h2>
                <div className="hero-btn">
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
          <div className="col-lg-12">
            <div className="hero-logos">
              <img src={herologo1} width={230} height={60} />
              <img src={herologo2} width={230} height={60} />
              <img src={herologo3} width={230} height={60} />
              <img src={herologo4} width={230} height={60} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
