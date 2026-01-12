import React from "react";

const Page4 = () => {
    return (
        <div
            className="container-fluid"
            style={{
                backgroundColor: "#456a4b",
                height: "auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center", // Centered vertically
                alignItems: "center",
                padding: "80px 10%", // Increased padding for better breathing room
                overflow: "hidden",
                position: "relative"
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center", // Vertically aligns text and flower
                    width: "100%",
                    gap: "50px"
                }}
            >
                {/* 1. LEFT SIDE: THE TEXT */}
                <div style={{
                    flex: 1.5,
                    textAlign: "left",
                }}>
                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "30.88px",
                        lineHeight: "1.2",
                        color: "#fffbe7",
                        marginBottom: "5px",
                    }}>
Where Will The Day Take You?
                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "30.88px",
                        lineHeight: "1.2",
                        color: "#fffbe7",
                        fontStyle: "italic",
                        marginBottom: "25px"
                    }}>
                        Explore With Abandon...
                    </h1>

                    <p style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "15.88px",
                        lineHeight: "1.8",
                        color: "#fffbe7",
                        textAlign: "justify",
                        margin: 0,
                        maxWidth: "90%" // Prevents text from hitting the flower too hard
                    }}>
Owners indulge in various tiered levels of membership for unparalleled access to resort facilities and services — dining venues, wellbeing facilities, wellness at Auberge, and a world of outdoor adventure — from award winning golf, hiking trails, and an outdoor pursuits center to racquet courts, hunting and sporting clays to horseback riding.
                    </p>
                </div>

                
            </div>
        </div>
    );
};

export default Page4;