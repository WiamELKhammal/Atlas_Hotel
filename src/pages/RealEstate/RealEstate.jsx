import React, { useState } from "react"; // Added useState
import RealEstate1 from './RealEstate1.jsx' ; 
import RealEstate2 from './RealEstate2.jsx';
import RealEstate3 from './RealEstate3.jsx';
import RealEstate4 from './RealEstate4.jsx';
import RealEstate5 from './RealEstate5.jsx';
import RealEstate6 from './RealEstate6.jsx';
import RealEstate7 from './RealEstate7.jsx';

import MyNavbar from '../../components/Navbar.jsx';
import Page8 from '../Home/page8.jsx';   
import Page9 from '../Home/page9.jsx';   

const Home = () => {
    // 1. Define the state to control the Navbar
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <>
            {/* 2. Pass isNavOpen and setIsNavOpen to the Navbar */}
            <MyNavbar 
                variant="greenText" 
                isNavOpen={isNavOpen} 
                setIsNavOpen={setIsNavOpen} 
            />

            <RealEstate1 /> 
            <RealEstate2 />
            <RealEstate3 />
            <RealEstate4 />
            <RealEstate5 /> 
            <RealEstate6 />
            <RealEstate7 />
            <Page9 />
            <Page8 />
        </>
    );
};

export default Home;