import React, { useState } from "react";
import MyNavbar from "../../components/Navbar.jsx"; // Adjust this path if needed
import HeroSection from "./HeroSection.jsx";
import Page2 from "./Page2.jsx";
import Page3 from "./Page3.jsx";
import Page4 from "./Page4.jsx";
import Page5 from "./page5.jsx";
import Page6 from "./page6.jsx";
import Page7 from "./page7.jsx";
import Page8 from "./page8.jsx";
import Page9 from "./page9.jsx";

const Home = () => {
    // 1. You MUST define the state here
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <>
            {/* 2. You MUST render the Navbar and pass the state props */}
            <MyNavbar 
                variant="hero" 
                isNavOpen={isNavOpen} 
                setIsNavOpen={setIsNavOpen} 
            />

            <HeroSection />
            <Page2 />
            <Page3 />
            <Page4 />
            <Page5 />
            <Page6 />
            <Page7 />
            <Page9 />
            <Page8 />
        </>
    );
};

export default Home;