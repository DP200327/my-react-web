import React from 'react';
import './AboutMe.css';
import mycv from '../../assets/cv.pdf';
import { FaGithub, FaLinkedin } from "react-icons/fa";

const AboutMe = () => {
  return (
    <section id='about' className='aboutme'>
      <h1>About</h1>
      <div className='about-container'>
        <p className='about'> 
          I am currently pursuing a degree in Computer Information
          and Systems (CIS) at Sabaragamuwa University. 
          I have a strong interest in software development, 
          web technologies, and building practical solutions that
          make an impact. My future goal is to create my own
          IT company and develop an exciting video game that
          people will love. One day, I hope to make my country
          proud through my work and contributions to the tech 
          industry. I enjoy learning new skills, exploring
          innovative ideas, and applying my knowledge to
          real-world projects.
        </p>
      </div>

      {/* Download CV */}
      <a href={mycv} download className='cv'>Download CV</a>

      {/* Social Links */}
      <div className="social-links">
        <a 
          href="https://www.linkedin.com/in/dinal-peraketiya-759155214?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
          target="_blank" 
          rel="noopener noreferrer"
          className="social-icon"
        >
          <FaLinkedin size={30} />
        </a>
        <a 
          href="https://github.com/DP200327" 
          target="_blank" 
          rel="noopener noreferrer"
          className="social-icon"
        >
          <FaGithub size={30} />
        </a>
      </div>
    </section>
  )
}

export default AboutMe;
