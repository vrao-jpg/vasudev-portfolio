import React from "react";
import { EXPERIENCE_AND_EDUCATION_DATA } from "../../util/constants";
import "./experienceAndEducation.css";
import { navigateToPage } from "../../util/util";

function ExperienceAndEducation() {
  return (
    <section
      id="ExperienceAndEducation"
      className="experienceEducationContainer"
    >
      <aside className="experienceHeading">
        <div className="sectionIndex">02</div>
        <h2>
          Experience
          <br />
          <em>& journey</em>
        </h2>
      </aside>

      <div className="timeline">
        {EXPERIENCE_AND_EDUCATION_DATA.map((data, index) => (
          <article key={data.id} className="timelineItem">
            <div className="timelineNumber">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div className="timelineYear">{data.year}</div>
            <div className="timelineContent">
              <h3>{data.heading}</h3>
              <h4>{data.subHeading}</h4>
              <p
                className={
                  data.link ? "workDescription linkStyle" : "workDescription"
                }
                onClick={data.link ? navigateToPage(data.link) : undefined}
              >
                {data.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceAndEducation;
