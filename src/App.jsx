import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MyNavbar from "./components/Navbar.jsx";
import Home from "./pages/Home/Home.jsx";
import Footer from "./components/Footer.jsx"; 
import Contact from "./pages/Contact/Contact.jsx";
import About from "./pages/About/About.jsx";
import Experience from "./pages/Experience/experience.jsx";
import AubergeResidences from "./pages/AubergeResidences/AubergeResidences.jsx";
import RealEstate from './pages/RealEstate/RealEstate.jsx';
import Availibility from './pages/Availibility/Availibility.jsx';
import NotFound from './pages/NotFound.jsx'; // Import the new page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/AubergeResidences" element={<AubergeResidences />} />
        <Route path="/RealEstate" element={<RealEstate />} />
        <Route path="/Availibility" element={<Availibility />} />
        
        {/* CATCH-ALL ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer /> 
    </Router>
  );
}

export default App;