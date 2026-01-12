import React, { useState } from "react"; // 1. Added useState
import MyNavbar from "../../components/Navbar.jsx";
import AubergeResidences1 from "./AubergeResidences1.jsx";
import AubergeResidences2 from "./AubergeResidences2.jsx";
import AubergeResidences3 from "./AubergeResidences3.jsx";  
import AubergeResidences4 from "./AubergeResidences4.jsx";
import AubergeResidences5 from "./AubergeResidences5.jsx";
import AubergeResidences6 from "./AubergeResidences6.jsx";
import AubergeResidences7 from "./AubergeResidences7.jsx";
import AubergeResidences8 from "./AubergeResidences8.jsx";
import AubergeResidences9 from "./AubergeResidences9.jsx";
import Page8 from "../Home/page8.jsx";

const Home = () => {
  // 2. Define the state for the menu toggle
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <>
      {/* 3. Pass props to MyNavbar so it can open and close */}
      <MyNavbar 
        variant="greenText" 
        isNavOpen={isNavOpen} 
        setIsNavOpen={setIsNavOpen} 
      />
      
      <AubergeResidences1 />
      <AubergeResidences2 />
      <AubergeResidences3 />
      <AubergeResidences4 />  
      <AubergeResidences5 />
      <AubergeResidences6 />
      <AubergeResidences7 />
      <AubergeResidences8 />
      <AubergeResidences9 />
      <Page8 />
    </>
  );
};

export default Home;