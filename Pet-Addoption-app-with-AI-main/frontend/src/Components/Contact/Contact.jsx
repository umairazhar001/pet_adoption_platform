import React from "react";
import developerPng from "./images/developer-png.png";

const Contact = () => {
  return (
    <div className="contactUs-main-container">
      <div className="contactUs-left-para">
        <h3>Let's get in touch</h3>
     
     <div className="countainer" style={{display:"flex", flexWrap:"wrap",width:"600px", paddingLeft:"40px", gap:"20px", marginTop:"60px"
     }}>

<div className="card1" style={{width:"250px", border:"4px solid black", borderRadius:"10px", padding:"10px"}}>
  <p>username : <span>Hamza Rasheed</span> </p>
  <p>Phone No :  <span>9068907149</span></p>
  <p>email : <span>hma@student.iul.ac.in</span></p>

</div>

<div className="card2" style={{width:"250px", border:"4px solid black", borderRadius:"10px", padding:"10px"}}>
  <p>username : <span>Mohd Umair Azhar</span> </p>
  <p>Phone No :  <span>7235020278</span></p>
  <p>email : <span>umairaz@student.iul.ac.in</span></p>

</div>


<div className="card3" style={{width:"250px", border:"4px solid black", borderRadius:"10px", padding:"10px"}}>
  <p>username : <span>Faiz Khan</span> </p>
  <p>Phone No :  <span>9118218959</span></p>
  <p>email : <span>FaizzKhan@student.iul.ac.in</span></p>

</div>


<div className="card4" style={{width:"300px", border:"4px solid black", borderRadius:"10px", padding:"10px"}}>
  <p>username : <span>Mohd Hassan Ashraf</span> </p>
  <p>Phone No :  <span>6306872750</span></p>
  <p>email : <span>hasanash@student.iul.ac.in</span></p>

</div>

     </div>

      </div>
      <div className="contactUs-pic">
        <img src={developerPng} alt="Profile"/>
      </div>
    </div>
  );
};

export default Contact;
