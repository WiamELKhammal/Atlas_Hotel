import React, { useState } from "react";
import MyNavbar from "../../components/Navbar.jsx";
import Availibility1 from "./Availibility1.jsx";
import Availibility2 from "./Availibility2.jsx";
import Page8 from "../Home/page8.jsx";

const Home = () => {
    // Shared state to control Navbar open/close
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <>
            {/* Pass state and setter to Navbar */}
            <MyNavbar 
                variant="greenText" 
                isNavOpen={isNavOpen} 
                setIsNavOpen={setIsNavOpen} 
            />
            
            <Availibility1 />
            
            {/* Pass setter to Listing page to close Nav when Inquiry opens */}
            <Availibility2 setIsNavOpen={setIsNavOpen} />
            
            <Page8 />
        </>
    );
};

export default Home;