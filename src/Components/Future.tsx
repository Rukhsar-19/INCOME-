import React from "react";
import "../Styles/Future.css";
import people1 from "../Assests/people1.webp";
import people2 from "../Assests/people2.webp";
import people3 from "../Assests/people3.webp";
import coin from "../Assests/coin.webp";
import tax from "../Assests/tax.webp";
import heart from "../Assests/heart.webp";
const Future = () => {
  return (
    <section className="future  main-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="future-left">
            <p className="coopc-color">
              We Don’t Just Dream — We Build Your Future.
            </p>

            <div className="future-placeholders">
              <div className="people-pics">
                <img src={people1} width={80} />
                <img src={people2} width={80} className="people-info" />
                <img src={people3} width={80} className="people-info" />
              </div>
              <div className="members-info">
                <p className="members-head">50k+ Members</p>
                <p className="members-para">around the world</p>
              </div>
            </div>
            </div>
          </div>
          <div className="col-lg-6">
            <p className="future-content">
              Imagine a life where financial stress no longer holds you back —
              where your bills are paid with ease, your dreams are finally
              within reach, and you're empowered to support your family,
              community, and others on the same journey
            </p>
            <div className="future-right">
              <div className="pay-info">
                <img src={coin} width={50} />
                <p className="monthly-charge">Pay Your Monthly Expenses</p>
              </div>
              <div className="tax-box">
                <div className="expenses">
                  <img src={tax} width={50} />
                  <p className="tax-name">Fund Your Best Life</p>
                </div>
                <div className="tax-info">
                  <p className="tax-para">
                    Have the freedom to follow your passions, support your
                    lifestyle
                  </p>
                  <div className="explore-btn">
                    <button className="getstart  explorebtn">
                      Explore More <i className="ri-arrow-right-long-line"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="followers">
                <img src={heart} width={40} />
                <p className="followers-head">Support Others You Care About</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Future;
