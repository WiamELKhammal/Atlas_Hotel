import React from "react";
import { Link } from "react-router-dom"; // Import Link for internal navigation

const Footer = () => {
    // Helper for smooth scroll to top when clicking footer links
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer style={{
            backgroundColor: "#fffbe7",
            color: "#456a4b",
            padding: "100px 15% 60px 15%", 
            fontFamily: "FannGrotesquePro, serif",
            fontSize: "13px",
            borderTop: "1px solid rgba(69, 106, 75, 0.1)"
        }}>
            {/* TOP SECTION: COLUMNS */}
            <div style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between", 
                alignItems: "flex-start",
                marginBottom: "120px" 
            }}>
                
                {/* COLUMN 1: GENERAL INFO */}
                <div style={{ minWidth: "200px" }}>
                    <h4 style={headingStyle}>GENERAL INFO</h4>
                    <Link to="/" onClick={scrollToTop} style={linkStyle}>Home</Link>
                    <Link to="/about" onClick={scrollToTop} style={linkStyle}>About</Link>
                    <Link to="/experience" onClick={scrollToTop} style={linkStyle}>Experiences</Link>
                    <Link to="/contact" onClick={scrollToTop} style={linkStyle}>Contact</Link>
                </div>

                {/* COLUMN 2: REAL ESTATE */}
                <div style={{ minWidth: "200px" }}>
                    <h4 style={headingStyle}>REAL ESTATE</h4>
                    {/* Assuming these are sections or separate pages */}
                    <Link to="/experience" onClick={scrollToTop} style={linkStyle}>Outdoor Pursuits</Link>
                    <Link to="/AubergeResidences" onClick={scrollToTop} style={linkStyle}>Auberge Residences</Link>
                    <Link to="/RealEstate" onClick={scrollToTop} style={linkStyle}>The Estates</Link>
                    <Link to="/Availibility" onClick={scrollToTop} style={linkStyle}>Availability</Link>
                </div>

                {/* COLUMN 3: CONTACT */}
                <div style={{ minWidth: "200px" }}>
                    <h4 style={headingStyle}>CONTACT</h4>
                    <a href="mailto:info@ownAtlas.com" style={linkStyle}>info@ownAtlas.com</a>
                    <a href="tel:2762223895" style={linkStyle}>276-222-3895</a>
                </div>

                {/* COLUMN 4: LOCATION */}
                <div style={{ minWidth: "250px", textAlign: "left" }}>
                    <h4 style={headingStyle}>LOCATION</h4>
                    <p style={{ margin: "0 0 20px 0", lineHeight: "1.8" }}>
                        Atlas Lodge<br />
                        2000 Busted Rock Road,<br />
                        Meadows of Dan, VA 24120
                    </p>
                    <a 
                        href="https://www.google.com/maps/search/?api=1&query=2000+Busted+Rock+Road+Meadows+of+Dan+VA+24120" 
                        target="_blank" 
                        rel="noreferrer"
                    >
                        <button style={googleMapsBtn}>GOOGLE MAPS</button>
                    </a>
                </div>
            </div>
        </footer>
    );
};

// Styles
const headingStyle = {
    fontSize: "13px",
    fontWeight: "bold",
    letterSpacing: "2px",
    color: "#976733",
    marginBottom: "25px",
    textTransform: "uppercase"
};

const linkStyle = {
    display: "block", // Ensures links stack vertically
    margin: "0 0 12px 0",
    cursor: "pointer",
    opacity: 0.9,
    textDecoration: "none",
    color: "inherit", // Keeps the green color
    transition: "opacity 0.2s ease"
};

const googleMapsBtn = {
    backgroundColor: "transparent",
    border: "1px solid #456a4b",
    color: "#456a4b",
    padding: "10px 20px",
    fontSize: "10px",
    fontWeight: "bold",
    letterSpacing: "1px",
    cursor: "pointer",
    width: "fit-content",
    marginTop: "5px",
    transition: "all 0.3s ease"
};

export default Footer;