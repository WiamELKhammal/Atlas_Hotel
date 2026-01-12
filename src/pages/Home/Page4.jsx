import React from "react";
import leafPic from "../../assets/tulip.png";

const Page4 = () => {
    return (
        <div
            className="container-fluid"
            style={{
                backgroundColor: "#fffbe7",
                height: "auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "center",
                padding: "20px 5%",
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
                }}
            >
                {/* LEFT SIDE: THE LEAF */}
                <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                    <img
                        src={leafPic}
                        alt="decorative leaf"
                        style={{
                            width: "200px",
                            height: "280px",
                            transform: "rotate(-15deg)",
                            filter: "brightness(0) saturate(100%) invert(98%) sepia(10%) saturate(464%) hue-rotate(357deg) brightness(101%) contrast(93%)",
                            opacity: "0.8",
                            marginTop: "0px"
                        }}
                    />
                </div>

                <div style={{
                    flex: 1.5,
                    textAlign: "left",
                    paddingRight: "15%",
                }}>
                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "30.88px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        marginTop: "0px",
                    }}>
                        Among Seemingly Endless Acres,
                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "30.88px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        marginTop: "0px",
                        fontStyle: "italic"
                    }}>
                        Explore With Abandon...
                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "15.88px",
                        lineHeight: "1.8",
                        color: "#456a4b",
                        textAlign: "justify",
                        marginTop: "0px",
                    }}>
                        Sun-drenched afternoons on the back nine. Blissful spa treatments. A delicious meal among the mountains. Time to take your time. Attune yourself to nature’s rhythms and return each day to the luxurious comfort and calm of home in the heart of it all.
                    </h1>
                </div>
            </div>
        </div>
    );
};

export default Page4;