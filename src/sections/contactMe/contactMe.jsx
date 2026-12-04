import React from "react";
import "./contactMe.css";
import { navigateToPage, mailTo } from "../../util/util";
import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL } from "../../util/constants";

function ContactMe() {
  return (
    <footer id="ContactMe" className="contactMeSection">
      <div className="contactKicker">04 / CONTACT</div>
      <div className="contactMain">
        <h2>
          Have a problem?
          <br />
          <em>Let’s solve it.</em>
        </h2>
        <button className="contactEmail" onClick={mailTo}>
          <span>vasudevrao822@gmail.com</span>
          <b>↗</b>
        </button>
      </div>

      <div className="contactFooter">
        <div className="availability">
          <i /> Open to thoughtful opportunities
        </div>
        <div className="contactSocials">
          <button onClick={navigateToPage(LINKEDIN_URL)}>LinkedIn</button>
          <button onClick={navigateToPage(GITHUB_URL)}>GitHub</button>
          <button onClick={navigateToPage(INSTAGRAM_URL)}>Instagram</button>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Vasudev Rao
        </div>
      </div>
    </footer>
  );
}

export default ContactMe;
