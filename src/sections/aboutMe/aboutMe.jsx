import React from "react";
import myPic from "../../assets/IMG-1822.png";
import "./aboutMe.css";
import { mailTo, navigateToPage } from "../../util/util";
import { RESUME_URL, LINKEDIN_URL, GITHUB_URL } from "../../util/constants";

function AboutMe() {
  return (
    <section id="AboutMe" className="aboutMeContainer">
      <div className="heroCopy">
        <div className="heroEyebrow">
          <span>01</span> FRONTEND-HEAVY FULL STACK ENGINEER
        </div>
        <h1>
          I build for the <em>web.</em>
          <br />
          And the <span>systems</span> behind it.
        </h1>
        <p className="heroIntro">
          Senior Software Engineer specializing in React and polished digital
          experiences, with Java and Spring Boot experience across the full
          stack.
        </p>

        <div className="heroActions">
          <button
            className="primaryAction"
            onClick={navigateToPage(RESUME_URL)}
          >
            View résumé <b>↗</b>
          </button>
          <button className="textAction" onClick={mailTo}>
            Let’s talk <b>→</b>
          </button>
        </div>

        <div className="heroMeta">
          <div>
            <span>CURRENT ROLE</span>
            <strong>Senior Software Engineer</strong>
          </div>
          <div>
            <span>AT</span>
            <strong>Walmart Global Tech</strong>
          </div>
          <div>
            <span>FROM</span>
            <strong>Apr 2026</strong>
          </div>
        </div>
      </div>

      <div className="heroVisual">
        <div className="portraitFrame">
          <img src={myPic} alt="Vasudev Rao" />
          <div className="portraitCaption">
            <span>VASUDEV RAO</span>
            <span>INDIA / UTC+5:30</span>
          </div>
        </div>
        <div className="stackBadge">
          <span>PRIMARY STACK</span>
          <strong>
            React <i>+</i> Java
          </strong>
        </div>
        <div className="heroSocials">
          <button onClick={navigateToPage(LINKEDIN_URL)}>LinkedIn ↗</button>
          <button onClick={navigateToPage(GITHUB_URL)}>GitHub ↗</button>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
