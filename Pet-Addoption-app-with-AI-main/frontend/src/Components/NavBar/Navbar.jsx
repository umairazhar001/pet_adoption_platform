import React  from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "./images/logo.png";


const Navbar = () => {


  const navigate = useNavigate()
  const handleLogout = () => {
localStorage.removeItem("token")
localStorage.removeItem('loggInuser')

setTimeout(() => {
  navigate("/signin")
},1000)

  }
  
  return (
    <div className="navbar-container">
      <div>
        <Link className="logo-container" to="/home">
          <img className="navbar-logo" src={logo} alt="PawFinds Logo" />
          <p style={{fontFamily:"serif ",lineHeight:"0.2"}}>SecondChance Pets</p>
        </Link>
      </div>
      <div>
        <ul className="navbar-links">
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/services">Services</Link>
          </li>
          <li>
            <Link to="/pets">Pets</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>
      </div>
      <div>
        <Link to="/services">
          <button style={{border:"2px solid ",padding:"5px 15px", borderRadius:"20px", fontWeight:"bolder", cursor: "pointer",
          backgroundColor: "#57B9FF",
          color:"white"  
}}>Give a Pet</button>
        </Link>
      </div>

      <button style={{border:"2px solid ",padding:"5px 15px", borderRadius:"20px", fontWeight:"bolder", cursor: "pointer",
  boxShadow:" 0 4px 8px rgba(98, 118, 124, 0.7)",
  transition: "box-shadow 0.3s ease"}} onClick={handleLogout}>
        Logout
      </button>


    </div>
  );
};

export default Navbar;
