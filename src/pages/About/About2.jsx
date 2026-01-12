import React from "react";
import page3pic from "../../assets/about2.png";
import leafPic from "../../assets/flower.png";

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
                    gap: "60px",
                }}
            >
                {/* LEFT COLUMN: TEXT + ASSETS AT BOTTOM */}
                <div style={{ flex: 1.2, textAlign: "left" }}>
                    <h1 style={{
                        fontSize: "15px",
                        letterSpacing: "0.9px",
                        fontWeight: 600,
                        color: "#976733ff",
                        marginBottom: "20px",
                        marginTop: "0px",
                        textTransform: "uppercase"
                    }}>
                        One Family’s Mountain Legacy
                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "25.88px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        marginBottom: "15px",
                        textAlign: "justify"
                    }}>
                        In 1977, the Primat family fell in love with Virginia’s Blue Ridge Mountains. Growing up alongside the steep peaks of the Alps, they were mesmerized by the soft blue undulations, the Dan River, the forests, and the people and rich culture.
                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "18.9px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        textAlign: "justify",
                        marginBottom: "40px"
                    }}>
                        In the spirit of sharing their treasured family place, the Primat family is extending a new invitation. A once-in-a-generation opportunity to own a home set amongst Atlas’s 12,000 wondrous acres where a world of amenities, incomparable service, and a lifetime of memories can be yours.
                    </h1>

                    {/* MINI-ROW: FLOWER + NEW TEXT */}
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center", // Keeps leaf and text centered to each other
                        gap: "20px"
                    }}>
                        {/* THE GREY LEAF */}
                        <img
                            src={leafPic}
                            alt="decorative leaf"
                            style={{
                                width: "280px", // Slightly reduced to make room for text
                                height: "auto",
                                transform: "rotate(20deg) scale(1.1)",
                                filter: "brightness(0) saturate(100%) invert(98%) sepia(10%) saturate(464%) hue-rotate(357deg) brightness(101%) contrast(90%)",
                                opacity: "0.8",
                            }}
                        />

                        {/* NEW TEXT COMPONENT */}
                        <p style={{
                            fontFamily: "FannGrotesquePro, serif",
                            fontSize: "16px",
                            fontStyle: "italic", // Gives it a "caption" or "mysterious" feel
                            lineHeight: "1.4",
                            color: "#456a4b",
                            opacity: 0.9,
                            maxWidth: "250px", // Keeps it from stretching too far
                            margin: 0
                        }}>
                            Along a trail, lock eyes with a deer and become part of something more mysterious.
                        </p>
                    </div>
                </div>

                {/* RIGHT COLUMN: MAIN SCENIC IMAGE */}
                <div style={{
                    flex: 1,
                    marginRight: "-5%",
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
            </div>
        </div>
    );
};

export default Page3;