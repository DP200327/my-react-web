import React, { useState } from 'react';
import './Navbar.css';
import { FaHome } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { FiCheckSquare } from "react-icons/fi";
import { MdCastForEducation } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import logo from '../../assets/logo.png';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar">
      <h1 className="nav-title"><img src={logo} alt="Logo" className="nav-logo" />Dinal peraketiya</h1>

      <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
        <li><FaHome /> <a href="#home">Home</a></li>
        <li><IoPerson /> <a href="#about">About Me</a></li>
        <li><FiCheckSquare /> <a href="#skills">Skills</a></li>
        <li><MdCastForEducation /><a href="#education">education</a></li>
      </ul>

      <div className="nav-connect"><FaPhoneAlt /><a href="#contact">Contact with Me</a> </div>

      {/* 🍔 Hamburger Icon */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>
    </div>
  );
};

export default Navbar;
