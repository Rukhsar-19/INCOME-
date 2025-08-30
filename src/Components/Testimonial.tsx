import React from "react";
import "../Styles/Testimonial.css";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";
import testpic1 from "../Assests/testpic1.webp";
import testpic2 from "../Assests/testpic2.webp";
import testpic3 from "../Assests/testpic3.webp";
import testpic4 from "../Assests/testpic4.webp";
import testpic5 from "../Assests/testpic5.webp";
import testpic6 from "../Assests/testpic6.webp";
const Testimonial = () => {
  return (
    <section className="testimonial main-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <p className="coopc-head">
              Testimonials from <span className="coopc-color">Our Members</span>
            </p>
          </div>
          <div className="col-lg-6">
            <p className="coopc-content">
              Every day, thousands of members from all walks of life are
              unlocking daily income, gaining financial freedom, and helping
              others do the sam
            </p>
          </div>
          <div className="col-lg-12">
            <Swiper
              slidesPerView={1}
              spaceBetween={10}
              pagination={{
                type: "progressbar",
              }}
              modules={[Pagination]}
              className="mySwiper"
            >
              <SwiperSlide>
                <div className="custom-layout">
                  <div className="left-col">
                    <img src={testpic1} alt="Left Big" />
                    <div className="play-icon">
                      <i className="ri-play-large-fill"></i>
                    </div>
                  </div>

                  <div className="middle-col">
                    <div className="middle-top">
                      <img src={testpic2} alt="Middle Top" />
                      <div className="play-icon">
                        <i className="ri-play-large-fill"></i>
                      </div>
                    </div>
                    <div className="middle-bottom">
                      <div className="middle-girl">
                        <img src={testpic3} alt="Middle Bottom Left" />
                        <div className="play-icon">
                          <i className="ri-play-large-fill"></i>
                        </div>
                      </div>
                      <div className="middle-boy">
                        <img src={testpic4} alt="Middle Bottom Right" />
                        <div className="play-icon">
                          <i className="ri-play-large-fill"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="right-col">
                    <div className="right-one">
                      <img src={testpic5} alt="Right Top" />
                      <div className="play-icon">
                        <i className="ri-play-large-fill"></i>
                      </div>
                    </div>
                    <div className="right-second">
                      <img src={testpic6} alt="Right Bottom" />
                      {/* <div className="play-icon"><i className="ri-play-large-fill"></i></div> */}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="custom-layout">
                  <div className="left-col">
                    <img src={testpic1} alt="Left Big" />
                    <div className="play-icon">
                      <i className="ri-play-large-fill"></i>
                    </div>
                  </div>

                  <div className="middle-col">
                    <div className="middle-top">
                      <img src={testpic2} alt="Middle Top" />
                      <div className="play-icon">
                        <i className="ri-play-large-fill"></i>
                      </div>
                    </div>
                    <div className="middle-bottom">
                      <div className="middle-girl">
                        <img src={testpic3} alt="Middle Bottom Left" />
                        <div className="play-icon">
                          <i className="ri-play-large-fill"></i>
                        </div>
                      </div>
                      <div className="middle-boy">
                        <img src={testpic4} alt="Middle Bottom Right" />
                        <div className="play-icon">
                          <i className="ri-play-large-fill"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="right-col">
                    <div className="right-one">
                      <img src={testpic5} alt="Right Top" />
                      <div className="play-icon">
                        <i className="ri-play-large-fill"></i>
                      </div>
                    </div>
                    <div className="right-second">
                      <img src={testpic6} alt="Right Bottom" />
                      <div className="play-icon">
                        <i className="ri-play-large-fill"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
