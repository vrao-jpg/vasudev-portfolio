import React from "react";
import "./skills.css";
import { SKILLS_DATA } from "../../util/constants";

function Skills() {
  const primary = SKILLS_DATA.slice(0, 4);
  const fullStack = SKILLS_DATA.slice(4);

  return (
    <section id="Skill" className="skillsContainer">
      <div className="skillsTop">
        <div className="skillsTitle">
          <div className="sectionIndex dark">03</div>
          <h2>
            Built with
            <br />
            <em>intent.</em>
          </h2>
        </div>

        <div className="codePanel" aria-label="Technology overview">
          <div className="codeHeader">
            <span>engineer.profile</span>
            <div>
              <i />
              <i />
              <i />
            </div>
          </div>
          <pre>{`{\n  "specialty": "frontend",\n  "languages": ["JavaScript", "Java"],\n  "frameworks": ["React", "Spring Boot"],\n  "approach": "accessible + scalable"\n}`}</pre>
        </div>
      </div>

      <div className="skillGroups">
        <div className="skillGroup primaryGroup">
          <div className="groupLabel">
            <span>PRIMARY</span>
            <b>Frontend craft</b>
          </div>
          <div className="skillList">
            {primary.map((skill) => (
              <div className="skillRow" key={skill.id}>
                <span>{skill.skillName}</span>
                <div>
                  <i style={{ width: `${skill.level}%` }} />
                </div>
                <strong>{skill.level}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="skillGroup">
          <div className="groupLabel">
            <span>SUPPORTING</span>
            <b>Full-stack depth</b>
          </div>
          <div className="skillTags">
            {fullStack.map((skill) => (
              <span key={skill.id}>{skill.skillName}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
