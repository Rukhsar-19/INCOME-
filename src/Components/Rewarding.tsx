import React from "react";
import "../Styles/Rewarding.css";
import rewardleft from "../Assests/rewardleft.webp";
import rewardleftpic2 from "../Assests/rewardleftpic2.webp";
const Rewarding = () => {
  return (
    <>
      <section className="rewarding main-padding">
        <div className="container">
          <div className="row align-items-flex-start">
            <div className="col-lg-6">
              <img src={rewardleft} width={500} />
            </div>
            <div className="col-lg-6">
              <div className="reward-left">
                <p className="reward-head">
                  The Most Rewarding System Ever Built
                </p>
                <p className="reward-content">
                  Coop was built, from the very first keystroke to the final
                  design, with YOU in mind—to ensure you receive maximum
                  benefits and have access to your money exactly when you need
                  it most.
                </p>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Start Earning Immediately – Get Paid Every Day
                  </p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Receive Up To 40% Every 28 Days From Personals
                  </p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">100% Royalty Payout</p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Mobius Loop Creates a True Unlimited Income
                  </p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Scalable Income From a Global System
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 2nd */}
      <section className="rewarding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="reward-left">
                <p className="reward-head">
                  The Most Rewarding System Ever Built
                </p>
                <p className="reward-content">
                  Coop was built, from the very first keystroke to the final
                  design, with YOU in mind—to ensure you receive maximum
                  benefits and have access to your money exactly when you need
                  it most.
                </p>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Start Earning Immediately – Get Paid Every Day
                  </p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Receive Up To 40% Every 28 Days From Personals
                  </p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">100% Royalty Payout</p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Mobius Loop Creates a True Unlimited Income
                  </p>
                </div>
                <div className="reward-points">
                  <div className="tick-circle">
                    <span className="tick-color">&#x2714;</span>
                  </div>
                  <p className="points-content">
                    Scalable Income From a Global System
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="rewardleftpic">
                <img src={rewardleftpic2} width={500} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Rewarding;
