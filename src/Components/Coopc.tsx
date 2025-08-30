import React from "react";
import "../Styles/Coopc.css";
// import homeback from "../Assests/homeback.webp";
const Coopc = () => {
  return (
    <section className="coopc main-padding">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <p className="coopc-head">
              Why Become <span className="coopc-color">a Part of Coopc?</span>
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
            <div className="coopc-member">
              <p className="coopc-one">01</p>
              <p className="coopc-oneinfo">Become a CoopC Member</p>
              <p className="coopc-para">
                Unlock life-changing income through the power of cooperative
                giving.
              </p>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="coopc-member">
              <p className="coopc-one">02</p>
              <p className="coopc-oneinfo">Invite 3 or More Friends</p>
              <p className="coopc-para">
                Grow together, earn together—build a better future with friends
                and family{" "}
              </p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="coopc-member">
              <p className="coopc-one">03</p>
              <p className="coopc-oneinfo">Earn Daily & Help Others</p>
              <p className="coopc-para">
                Be a force for good—join the movement to eliminate poverty
                worldwide.{" "}
              </p>
            </div>
          </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coopc;
