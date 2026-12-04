import React, { useState } from "react";
import "./menuBar.css";
import { scrollIntoViewWithOffset } from "../../util/util";

function MenuBar() {
  const [open, setOpen] = useState(false);

  const navigateTo = (id) => () => {
    setOpen(false);
    scrollIntoViewWithOffset(`#${id}`, 72);
  };

  const links = [
    ["About", "AboutMe"],
    ["Experience", "ExperienceAndEducation"],
    ["Stack", "Skill"],
    ["Contact", "ContactMe"],
  ];

  return (
    <header className="menuBarContainer">
      <button
        className="brandMark"
        onClick={navigateTo("AboutMe")}
        aria-label="Go to home"
      >
        <span>VR</span>
        <span className="brandStatus">
          <i /> AVAILABLE
        </span>
      </button>

      <nav className="menuList" aria-label="Primary navigation">
        {links.map(([label, id], index) => (
          <button key={id} onClick={navigateTo(id)}>
            <span>0{index + 1}</span>
            {label}
          </button>
        ))}
      </nav>

      <button
        className={`hamburgerDimension ${open ? "isOpen" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        <span />
        <span />
      </button>

      {open && (
        <nav className="dropDownContainer">
          {links.map(([label, id]) => (
            <button key={id} onClick={navigateTo(id)}>
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

export default MenuBar;
