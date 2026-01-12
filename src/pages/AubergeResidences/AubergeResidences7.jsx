import React from "react";
import residencePic from "../../assets/glissa.png";

const Page3 = () => {
    return (
        <div
            className="container-fluid"
            style={{
                backgroundColor: "#fffbe7",
                height: "auto",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
            }}
        >


            {/* 2. IMAGE & BOX SECTION (2% Padding) */}
            <div
                style={{
                    padding: "0 2% 80px 2%", // Stretches closer to the edges
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "stretch", // Forces green box to match image height
                    width: "100%",
                }}
            >
                {/* LEFT: THE IMAGE */}

                {/* RIGHT: THE UNIFIED GREEN BOX */}
                <div style={{
                    flex: 1,
                    backgroundColor: "#456a4b",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                }}>
                    {/* Top Content */}
                    <div style={{ padding: "40px 30px" }}>

                        <h2 style={{
                            fontSize: "24px",
                            margin: 0,
                            fontWeight: "400",
                            color: "#fff",
                            fontFamily: "FannGrotesquePro, serif",
                        }}>
                            Make The Blue
                        </h2>
                        <h2 style={{
                            fontSize: "24px",
                            margin: 0,
                            fontWeight: "400",
                            color: "#fff",
                            fontFamily: "FannGrotesquePro, serif",
                        }}>
                            Ridge Mountains
                        </h2>
                        <h2 style={{
                            fontSize: "24px",
                            margin: 0,
                            fontWeight: "400",
                            color: "#fff",
                            fontFamily: "FannGrotesquePro, serif",
                        }}>
                            Home
                        </h2>
                    </div>

                    {/* Bottom Content */}
                    <div style={{ padding: "40px 30px" }}>
                        <p style={{
                            fontFamily: "FannGrotesquePro, serif",
                            fontSize: "16px",
                            lineHeight: "1.6",
                            color: "#fff",
                            marginBottom: "25px"
                        }}>
                            With ownership comes exclusive access to Atlas Resort’s amenities, experiences, and incomparable service.

                        </p>
                        <a href="#" style={{
                            color: "#fff",
                            fontFamily: "FannGrotesquePro, serif",

                            textDecoration: "underline",
                            textDecorationColor: "#f5e6ca",
                            textUnderlineOffset: "8px",
                            fontSize: "14px",
                            fontWeight: "bold",
                            letterSpacing: "1px"
                        }}>
                            LEARN MORE
                        </a>
                    </div>
                </div>
                <div style={{ flex: 1.8 }}>
                    <img
                        src={residencePic}
                        alt="Auberge Residences"
                        style={{
                            width: "100%",
                            height: "100%",
                            display: "block",
                            objectFit: "cover"
                        }}
                    />
                </div>

            </div>
        </div>
    );
};

export default Page3;