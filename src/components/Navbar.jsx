import React, { useEffect } from "react";
import { Navbar, Nav, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi"; 

import AtlasLogoWhite from "../assets/ATLASWHITE.png";
import AtlasLogoGreen from "../assets/ATLASGREEN.png";

const MyNavbar = ({ variant = "hero", isNavOpen, setIsNavOpen }) => {
  
  // 1. SCROLL LOCK: Prevents background scrolling when menu is open
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (isNavOpen) {
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
    } else {
      root.style.overflow = "";
      body.style.overflow = "";
    }
    return () => {
      root.style.overflow = "";
      body.style.overflow = "";
    };
  }, [isNavOpen]);

  const isGreenText = variant === "greenText";
  const isGreen = variant === "green";

  // Color & Logo Logic
  const textColor = isGreenText ? "#456a4b" : "#ffffff";
  const logoSrc = (isGreen || isGreenText) ? AtlasLogoGreen : AtlasLogoWhite;
  const bgColor = isGreen ? "#456a4b" : "transparent";

  // Helper to close nav
  const closeNav = () => setIsNavOpen(false);

  return (
    <>
      <Navbar
        style={{
          position: "absolute", 
          top: 0,
          left: 0,
          backgroundColor: isNavOpen ? "transparent" : bgColor,
          transition: "background-color 0.3s ease",
          paddingTop: "25px",
          paddingBottom: "25px",
          width: "100%",
          zIndex: 2000, 
          border: "none"
        }}
        className="px-4"
      >
        <Container fluid className="d-flex align-items-center justify-content-between">
          
          {/* LEFT: STABILIZED TOGGLE */}
          <div 
            style={{ 
                cursor: "pointer", 
                display: "flex", 
                alignItems: "center", 
                zIndex: 2100, 
                minWidth: "120px" // Prevents layout shifting
            }}
            onClick={() => setIsNavOpen(!isNavOpen)}
          >
            <div style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {isNavOpen ? (
         <HiOutlineMenuAlt4 size={28} style={{ color: "#ffffff" }} />

              ) : (
                 <HiOutlineMenuAlt4 size={28} style={{ color: textColor }} />
              )}
            </div>
            <span style={{
              fontFamily: "Centra, sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              textTransform: "uppercase",
              color: isNavOpen ? "#ffffff" : textColor,
              letterSpacing: "1.5px",
              marginLeft: "8px"
            }}>
              {isNavOpen ? "" : "MENU"}
            </span>
          </div>

          {/* CENTER: LOGO (Hidden when open) */}
          <div className="position-absolute start-50 translate-middle-x" 
               style={{ 
                 opacity: isNavOpen ? 0 : 1, 
                 visibility: isNavOpen ? "hidden" : "visible",
                 transition: "opacity 0.4s ease",
                 pointerEvents: isNavOpen ? "none" : "auto"
               }}>
            <Link to="/" onClick={closeNav}>
              <img src={logoSrc} alt="Atlas Lodge" height="150" style={{ display: "block", backgroundColor: "transparent" }} />
            </Link>
          </div>

          {/* RIGHT: CONTACT LINKS (Hidden when open) */}
          <div className="d-none d-lg-flex" 
               style={{ 
                 opacity: isNavOpen ? 0 : 1, 
                 visibility: isNavOpen ? "hidden" : "visible",
                 transition: "opacity 0.4s ease",
                 pointerEvents: isNavOpen ? "none" : "auto",
                 minWidth: "120px",
                 justifyContent: "flex-end"
               }}>
            <Nav className="gap-4">
              <Nav.Link as={Link} to="/Availibility" style={{ fontSize: "12px", color: textColor, fontWeight: 600, letterSpacing: "1px" }}>AVAILABILITY</Nav.Link>
              <Nav.Link as={Link} to="/contact" style={{ fontSize: "12px", color: textColor, fontWeight: 600, letterSpacing: "1px" }}>CONTACT</Nav.Link>
            </Nav>
          </div>
        </Container>
      </Navbar>

      {/* FULL SCREEN OVERLAY MENU */}
      <div style={{
        position: "fixed", 
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        backgroundColor: "#456a4b",
        zIndex: 1500, 
        visibility: isNavOpen ? "visible" : "hidden",
        opacity: isNavOpen ? 1 : 0,
        transform: isNavOpen ? "translateY(0)" : "translateY(-100%)",
        transition: "all 0.7s cubic-bezier(0.77, 0, 0.175, 1)",
        display: "flex",
        alignItems: "center",
        color: "#ffffff"
      }}>
        <Container>
          <Row className="px-5 text-start">
            
            {/* COLUMN 1: GENERAL INFO */}
            <Col md={3} className="mb-5 mb-md-0">
              <h4 style={menuHeadingStyle}>GENERAL INFO</h4>
              <Link to="/" onClick={closeNav} style={menuLinkWrapperStyle}><p style={menuLinkStyle}>Home</p></Link>
              <Link to="/about" onClick={closeNav} style={menuLinkWrapperStyle}><p style={menuLinkStyle}>About</p></Link>
              <Link to="/experience" onClick={closeNav} style={menuLinkWrapperStyle}><p style={menuLinkStyle}>Experiences</p></Link>
              <Link to="/contact" onClick={closeNav} style={menuLinkWrapperStyle}><p style={menuLinkStyle}>Contact</p></Link>
            </Col>

            {/* COLUMN 2: REAL ESTATE */}
            <Col md={3} className="mb-5 mb-md-0">
              <h4 style={menuHeadingStyle}>REAL ESTATE</h4>
              <Link to="/AubergeResidences" onClick={closeNav} style={menuLinkWrapperStyle}><p style={menuLinkStyle}>Auberge Residences</p></Link>
              <Link to="/RealEstate" onClick={closeNav} style={menuLinkWrapperStyle}><p style={menuLinkStyle}>The Estates</p></Link>
              <Link to="/Availibility" onClick={closeNav} style={menuLinkWrapperStyle}><p style={menuLinkStyle}>Availability</p></Link>
            </Col>

            {/* COLUMN 3: CONTACT */}
            <Col md={3} className="mb-5 mb-md-0">
              <h4 style={menuHeadingStyle}>CONTACT</h4>
              <a href="mailto:info@owncom" style={menuLinkWrapperStyle}><p style={menuLinkStyle}>info@ownAtlas.com</p></a>
              <a href="tel:2762223895" style={menuLinkWrapperStyle}><p style={menuLinkStyle}>276-222-3895</p></a>
            </Col>

            {/* COLUMN 4: LOCATION */}
            <Col md={3}>
              <h4 style={menuHeadingStyle}>LOCATION</h4>
              <p style={{ margin: "0 0 25px 0", lineHeight: "1.8", fontSize: "16px", opacity: 0.9, fontFamily: "serif" }}>
                Atlas Lodge<br />
                2000 Busted Rock Road,<br />
                Meadows of Dan, VA 24120
              </p>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer">
                <button style={menuBtnStyle}>GOOGLE MAPS</button>
              </a>
            </Col>

          </Row>
        </Container>
      </div>
    </>
  );
};

// --- STYLES ---

const menuHeadingStyle = {
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "2.5px",
    color: "#dcd9c0", 
    marginBottom: "35px",
    textTransform: "uppercase"
};

const menuLinkWrapperStyle = {
    color: "inherit",
    textDecoration: "none"
};

const menuLinkStyle = {
    fontSize: "24px",
    margin: "0 0 18px 0",
    cursor: "pointer",
    opacity: 0.9,
    fontFamily: "FannGrotesquePro, serif",
    transition: "opacity 0.2s ease",
};

const menuBtnStyle = {
    backgroundColor: "transparent",
    border: "1px solid #ffffff",
    color: "#ffffff",
    padding: "12px 28px",
    fontSize: "11px",
    fontWeight: "bold",
    letterSpacing: "1.5px",
    cursor: "pointer",
    marginTop: "10px",
    textTransform: "uppercase",
    transition: "all 0.3s ease"
};

export default MyNavbar;