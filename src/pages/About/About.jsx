import React, { useState } from "react"; // 1. Import useState
import About1 from "./About1.jsx";
import About2 from "./About2.jsx";
import MyNavbar from "../../components/Navbar.jsx";
import About3 from "./About3.jsx";
import About4 from "./About4.jsx";

import Page8 from "../Home/page8.jsx";

const Home = () => {
  // 2. Define the state to manage the navbar toggle
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <>
      <div style={{ overflowX: "hidden", width: "100%" }}>
        {/* 3. Pass state and setter to the Navbar */}
        <MyNavbar 
          variant="greenText" 
          isNavOpen={isNavOpen} 
          setIsNavOpen={setIsNavOpen} 
        />
        
        <About1 />
        <About2 />
        <About3 />
        <About4 />
        <Page8 />
      </div>
    </>
  );
};

export default Home;