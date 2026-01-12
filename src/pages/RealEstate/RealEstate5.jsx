import React from "react";
import page3pic from "../../assets/estate5.png";

const Page3 = () => {
    return (
        <div
            className="container-fluid"
            style={{
                backgroundColor: "#fffbe7",
                height: "auto",
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "80px 10%",
                overflow: "hidden",
                position: "relative"
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-start",
                    width: "100%",
                    // INCREASED GAP: Changed from 60px to 120px for more breathing room
                    gap: "120px", 
                }}
            >
                {/* LEFT COLUMN: MAIN SCENIC IMAGE */}
                <div style={{
                    flex: 1,
                    // REMOVED: marginRight: "-5%" to prevent the image from creeping toward the text
                    marginTop: "0px"
                }}>
                    <img
                        src={page3pic}
                        alt="Scenic view"
                        style={{
                            width: "100%",
                            height: "auto",
                            display: "block",
                            boxShadow: "15px 15px 40px rgba(0,0,0,0.08)"
                        }}
                    />
                </div>

                {/* RIGHT COLUMN: TEXT CONTENT */}
                <div style={{ 
                    flex: 1, // Adjusted to 1 to keep both sides balanced
                    textAlign: "left" 
                }}>
                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "28.88px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        marginTop: "0px",
                        marginBottom: "20px"
                    }}>
                        Room To Breathe & Be
                    </h1>

                    <p style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "18.9px",
                        lineHeight: "1.6",
                        color: "#456a4b",
                        textAlign: "justify",
                        margin: 0
                    }}>
                        The Estates are designed to preserve and protect their treasured landscape — 
                        each tailored to the unique topography and gifts of the Virginia highlands. 
                        Drawing from historic village traditions, The Estates offer both privacy 
                        and connection — a community within a community.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Page3;