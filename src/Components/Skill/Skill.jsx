import React from "react";
import "./Skill.css";
import bgVideo from '../../assets/video.mp4';

const Skill = () => {
  return (
    <section id='skills' className="skills-section">
      {/* 🎥 Background Video */}
      <video autoPlay loop muted playsInline preload="auto" className="skills-video">
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="skills-overlay"></div>

      {/* Overlay content */}
      <div className="skills-content">
        <h1 className="skills-title">My Skills</h1>

        {/* Technical Skills */}
        <div className="skills-category">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-box skill-box-1">
              <span>JavaScript</span>
            </div>
            <div className="skill-box skill-box-2">
              <span>Java</span>
            </div>
            <div className="skill-box skill-box-3">
              <span>Python</span>
            </div>
            <div className="skill-box skill-box-4">
              <span>React</span>
            </div>
            <div className="skill-box skill-box-5">
              <span>Node.Js</span>
            </div>
            <div className="skill-box skill-box-6">
              <span>MySQL</span>
            </div>
          </div>
        </div>

        {/* Soft Skills */}
        <div className="skills-category">
          <h2>Soft Skills</h2>
          <div className="soft-skills-grid">
            <div className="soft-skill-box soft-skill-box-1">
              <span>Teamwork</span>
            </div>
            <div className="soft-skill-box soft-skill-box-2">
              <span>Creativity</span>
            </div>
            <div className="soft-skill-box soft-skill-box-3">
              <span>Leadership</span>
            </div>
            <div className="soft-skill-box soft-skill-box-4">
              <span>Time Management</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skill;