import React from "react";
import "../Styles/Header.css";
import incomelogo from "../Assests/incomelogo.webp";
const Header = () => {
  return (
    <section className="header">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4">
            <img src={incomelogo} width={170} />
          </div>
          <div className="col-lg-4">
            <ul className="headlist">
              <li>
                <a href="#" className="home-active">
                  Home
                </a>
              </li>
              <li>
                <a href="#">How It Works</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <div className="header-btn">
              <button className="joinbtn">Join In</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
