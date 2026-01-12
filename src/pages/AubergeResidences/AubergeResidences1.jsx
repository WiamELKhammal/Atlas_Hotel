import React from "react";
import contactImg from "../../assets/auberge1.png";

const Page9 = () => {
    return (
        <div style={{ backgroundColor: "#fffbe7", minHeight: "100vh", width: "100%" }}>
            <style>
                {`
                    html, body {
                        margin: 0 !important;
                        padding: 0 !important;
                        overflow-x: hidden !important;
                        width: 100% !important;
                        background-color: #fffbe7 !important;
                    }
                    #root {
                        width: 100% !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }
                `}
            </style>

            {/* 1. HEADER SECTION - Reduced height and padding */}
            <div style={{
                paddingTop: "120px", // Space for the navbar
                paddingBottom: "40px", // Small gap between text and image
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                width: "100%"
            }}>
                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "12px",
                    letterSpacing: "3px",
                    fontWeight: 600,
                    color: "#976733ff",
                    textTransform: "uppercase",
                    marginBottom: "10px",
                }}>
                    Auberge Residences
                </h1>
                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "40px",
                    lineHeight: "1.2",
                    color: "#456a4b",
                    margin: 0
                }}>
                    A Collection Of 25 Soulful
                </h1>
                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "40px",
                    lineHeight: "1.2",
                    color: "#456a4b",
                    margin: 0
                }}>
                    Mountain Retreats                </h1>
            </div>

            {/* 2. IMAGE SECTION - Removed sticky to eliminate bottom space */}
            <div style={{
                width: "100vw",
                display: "block",
                boxSizing: "border-box",
                marginLeft: "calc(-50vw + 50%)",
                marginRight: "calc(-50vw + 50%)"
            }}>
                <div style={{
                    paddingLeft: "5%",
                    paddingRight: "5%",
                    width: "100%",
                    boxSizing: "border-box",
                }}>
                    <img
                        src={contactImg}
                        alt="About Atlas"
                        style={{
                            width: "100%",
                            height: "auto", // Keeps natural aspect ratio
                            maxHeight: "85vh", // Prevents image from being too tall
                            objectFit: "cover",
                            display: "block"
                        }}
                    />
                </div>
            </div>

            {/* 3. SMALL FOOTER SPACE - Reduced from 100vh */}
            <div style={{ height: "60px" }}></div>
        </div>
    );
};

export default Page9;