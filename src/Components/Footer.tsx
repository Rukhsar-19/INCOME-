import React from "react";
import "../Styles/Footer.css";
import incomelogo from "../Assests/incomelogo.webp";
const Footer = () => {
  return (
    <section className="footer">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4">
            <img src={incomelogo} width={170} />
          </div>
          <div className="col-lg-4">
            <ul className="footlist">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">How it works</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <div className="logosfooter">
              <a href="#" className="socialicons">
                <i className="ri-google-fill"></i>
              </a>
              <a href="#" className="socialicons">
                <i className="ri-facebook-circle-fill"></i>
              </a>
              <a href="#" className="socialicons">
                <i className="ri-twitter-fill"></i>
              </a>
              <a href="#" className="socialicons">
                <i className="ri-linkedin-box-fill"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="copyreserved">
              <a href="#" className="copyright">
                ©2025 CoopC. All Rights Reserved
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="termandconditions">
              <a href="#" className="privacy">
                Privacy Policy
              </a>
              <a href="#" className="terms">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
