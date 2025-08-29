import React from "react";
import girlHoldingADog from "./images/girlHoldingADog.png";
import homepageDog from "./images/homepageDog.png";
import footPrint from "./images/footPrint.png";
import { Link, useNavigate } from "react-router-dom";

const HomeLandingContainer = (props) => {

  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  const navigate = useNavigate()

  function handleClick(){
    navigate("/Aibot")
  }

  return (
    <div className="home-container relative">

{/* <!-- TailwindCSS Button with Glowing Gradient --> */}
<button class="fixed w-[180px] h-[60px] text-white font-semibold text-lg rounded-[10px] flex items-center justify-center overflow-hidden group bottom-[130px] right-20 " onClick={handleClick}>

  <span class=" z-10 w-[156px] h-[45px] text-center leading-[45px] rounded-[22px] bg-gradient-to-b from-[#2b2b2b] to-[#444]">
    Talk with AI
  </span>

  {/* <!-- Glow Layer (before) --> */}
  <span class="absolute inset-0 m-auto w-[106%] h-[120%] rounded-[10px] bg-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] z-[-1] transition-all duration-300 group-hover:scale-[0.98]"></span>

  {/* <!-- Gradient Blur Container --> */}
  <span class="absolute top-1/2 left-1/2 w-[106%] h-[115%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[10px] z-[-2] blur-[10px] transition-all duration-300 group-hover:blur-[5px] scale-100 group-hover:scale-[0.98]">
    <span class="absolute top-1/2 left-1/2 w-[110%] aspect-square rounded-full blur-[10px] animate-rotate -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[hsl(226,81%,64%)] via-[hsl(91,81%,64%)] to-[hsl(181,81%,64%)] transition-all duration-300 group-hover:blur-[5px]"></span>
  </span>
</button>


      <div className="homeContainer-left">
        <div>
          <p className="home-title">
            <div className="home-titlePlusPng">
            <p>Your Pets </p><img src={homepageDog} alt="Dog sitting"/>
            </div>
            Are Our
            <br />
            Priority
          </p>
          <p className="home-second-para">
            {props.description}
          </p>
        </div>
        <div className="adopt-btn">
          <Link to='/pets'><button className="Home-button" onClick={scrollToTop}><p>Adopt a Pet</p><img src={footPrint} alt="footprint" /></button></Link>
        </div>
      </div>
      <div className="homeContainer-right">
        <img src={girlHoldingADog} alt='Girl holding a Dog'/>
      </div>
    </div>
  );
};

export default HomeLandingContainer;
