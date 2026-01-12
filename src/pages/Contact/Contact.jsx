import React, { useState } from "react"; // 1. Import useState
import Contact1 from "./Contact1.jsx";
import MyNavbar from "../../components/Navbar.jsx";

const Home = () => {
  // 2. Define the state
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <>
      {/* 3. Connect the state to the Navbar */}
      <MyNavbar 
        variant="greenText" 
        isNavOpen={isNavOpen} 
        setIsNavOpen={setIsNavOpen} 
      />
      
      <Contact1 />
    </>
  );
};

export default Home;