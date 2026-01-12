import React, { useState } from "react"; // Added useState
import Experience1 from "./experience1.jsx";
import Experience2 from "./experience2.jsx";
import Experience3 from "./experience3.jsx";
import Experience4 from "./experience4.jsx";
import Experience5 from "./experience5.jsx";
import Experience6 from "./experience6.jsx";
import Experience7 from "./experience7.jsx";

import Page8 from "../Home/page8.jsx";
import MyNavbar from "../../components/Navbar.jsx";

const Home = () => {
  // 1. Define the state to manage the menu
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <>
      <div style={{ overflowX: "hidden", width: "100%" }}>
        {/* 2. Pass the state and the setter function to the Navbar */}
        <MyNavbar 
          variant="greenText" 
          isNavOpen={isNavOpen} 
          setIsNavOpen={setIsNavOpen} 
        />

        <Experience1 />
        <Experience2 />
        <Experience3 />
        <Experience4 />
        <Experience5 />
        <Experience6 />
        <Experience7 />

        <Page8 />
      </div>
    </>
  );
};

export default Home;