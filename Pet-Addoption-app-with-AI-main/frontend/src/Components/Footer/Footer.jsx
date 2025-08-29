import React from "react";
import { Link } from "react-router-dom";
import logo from "./images/logo.png";

const Footer = () => {
  return (
    <footer className="footer z- relative">
      <div>
        <Link className="logo-container" to="/">
          <img className="navbar-logo" src={logo} alt="PawFinds Logo" />
          <p style={{fontFamily:"serif ",lineHeight:"0.2"}}>SecondChance Pets</p>
        </Link>
      </div>
      <div className="below-footer">
        <p>
          You can reach me at{" "}
          <a >
            <br />
    <strong>
    hma@student.iul.ac.in </strong>
            <br />
            <strong>umairaz@student.iul.ac.in </strong>
            <br />

            <strong>
            Faizzkhan@student.iul.ac.in </strong>
            <br />
            <strong>hasanash@student.iul.ac.in</strong>
          </a>
        </p>
        <p>
          <a
            className="contact-links"
            href="https://www.linkedin.com/in/kashiekzmi/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-linkedin-square"></i> Linkedin
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="https://github.com/MohdHassanash01?tab=projects"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-github"></i> GitHub
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="#"
            rel="noopener noreferrer"
          >
            <i className="fa fa-instagram"></i> Instagram
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="https://api.whatsapp.com/qr/GXRHM7PEPNOKA1?autoload=1&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-whatsapp"></i> WhatsApp
          </a>
        </p>
        <p>&copy; 2025 <b>Faiz Khan</b> , <b>Umair Azhar</b> ,<b>Hamza Rasheed</b> , <b>Mohd Hassan Ashraf </b></p>
      </div>
    </footer>
  );
};

export default Footer;
