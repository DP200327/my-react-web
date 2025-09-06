import React from "react";
import "./Education.css";
import schoolLogo from "../../assets/drck.png";
import uniLogo from "../../assets/susl.png";

const Education = () => {
  return (
    <section id='education'className="education-section">
      <h1 className="education-title">education</h1>
      <p className="education-description">
        From 2009 to 2022, I studied at <strong>Dharmaraja College</strong>, 
        where I successfully completed both my O/L and A/L examinations. 
        After that, I was selected to join <strong>Sabaragamuwa University of Sri Lanka</strong>, 
        where I am currently following a <strong>CIS degree program</strong>. 
        My dream after completing this degree is to focus on the IT field and 
        eventually build my own IT company. While I haven’t decided on my Master’s yet, 
        I am determined to continue my journey of learning and growth.
      </p>

      <div className="edu-container">
        <div className="edu-card">
          <img src={schoolLogo} alt="Dharmaraja College Logo" className="edu-logo" />
          <h2>Dharmaraja College</h2>
          <p>2009 – 2022 | Completed O/L & A/L successfully.</p>
        </div>

        <div className="edu-card">
          <img src={uniLogo} alt="Sabaragamuwa University Logo" className="edu-logo" />
          <h2>Sabaragamuwa University</h2>
          <p>Currently following a CIS degree program with plans to grow in IT.</p>
        </div>
      </div>
    </section>
  );
};

export default Education;
