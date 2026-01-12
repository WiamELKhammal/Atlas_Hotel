import React, { useState } from "react";
import { Link } from "react-router-dom";
import MyNavbar from "../components/Navbar.jsx";

const NotFound = () => {
    // State for the navbar to function on this page
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <>
            {/* Injecting local styles specifically for the 404 experience */}
            <style>
                {`
                    html, body {
                        margin: 0 !important;
                        padding: 0 !important;
                        overflow: hidden !important;
                        width: 100% !important;
                        height: 100% !important;
                        background-color: #456a4b !important; /* Force green background */
                    }
                    #root {
                        width: 100% !important;
                        height: 100% !important;
                    }
                `}
            </style>

            <MyNavbar 
                variant="hero" // White logo/text variant
                isNavOpen={isNavOpen} 
                setIsNavOpen={setIsNavOpen} 
            />
            
            <div style={{
                backgroundColor: "#456a4b",
                height: "100vh",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "#ffffff",
                textAlign: "center",
                padding: "20px",
                position: "relative",
                zIndex: 1
            }}>
                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "clamp(100px, 20vw, 200px)", // Responsive sizing
                    margin: "0",
                    lineHeight: "0.8",
                    opacity: 0.15,
                    fontWeight: "bold"
                }}>
                    404
                </h1>
                
                <h2 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "28px",
                    marginTop: "-20px",
                    marginBottom: "20px",
                    letterSpacing: "3px",
                    textTransform: "uppercase"
                }}>
                    Page Not Found
                </h2>
                
                <p style={{
                    fontSize: "16px",
                    maxWidth: "450px",
                    lineHeight: "1.6",
                    opacity: 0.8,
                    marginBottom: "40px",
                    fontFamily: "serif",
                    fontStyle: "italic"
                }}>
                    The wilderness is vast, but this path leads nowhere. 
                    Let us guide you back to the Lodge.
                </p>

                <Link to="/" style={{ textDecoration: "none" }}>
                    <button style={{
                        backgroundColor: "transparent",
                        border: "1px solid #ffffff",
                        color: "#ffffff",
                        padding: "14px 45px",
                        fontSize: "11px",
                        fontWeight: "bold",
                        letterSpacing: "2px",
                        cursor: "pointer",
                        textTransform: "uppercase",
                        transition: "all 0.4s ease",
                        outline: "none"
                    }}
                    onMouseOver={(e) => {
                        e.target.style.backgroundColor = "#ffffff";
                        e.target.style.color = "#456a4b";
                    }}
                    onMouseOut={(e) => {
                        e.target.style.backgroundColor = "transparent";
                        e.target.style.color = "#ffffff";
                    }}>
                        Return to Home
                    </button>
                </Link>
            </div>
        </>
    );
};

export default NotFound;