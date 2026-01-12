import React from "react";
import page3pic from "../../assets/page3.png";
import bottomPic from "../../assets/family_mountain.png";
import leafPic from "../../assets/leaf.png";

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
                    alignItems: "flex-start", // Aligns top of text with top of right image
                    width: "100%",
                    gap: "60px",
                }}
            >
                {/* LEFT COLUMN: TEXT + TWO ASSETS AT BOTTOM */}
                <div style={{ flex: 1.2, textAlign: "left" }}>
                    <h1 style={{
                        fontSize: "15px",
                        letterSpacing: "0.9px",
                        fontWeight: 600,
                        color: "#976733ff",
                        marginBottom: "20px",
                        marginTop: "0px"
                    }}>
                        MAKING MEMORIES
                    </h1>

                    <h1 style={{
                 fontFamily: "FannGrotesquePro, serif",
                        fontSize: "28.88px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        marginTop: "0px",
                    }}>
                        Stunning sunrises and sunsets from your porch. Stargazing and s’mores by the fire. Hikes along picturesque trails. Thrilling mountain bike rides.
                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "18.9px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        textAlign: "justify",
                        marginBottom: "40px"
                    }}>
                        On 12,000 acres where creeks and a river run. Where clouds kiss mountaintops. Birds, trees, and wildflowers speak a language you’ll come to call your own.
                    </h1>

                    {/* MINI-ROW: SECOND IMAGE + GREY LEAF */}
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: "30px"
                    }}>
                        <img
                            src={bottomPic}
                            alt="Family in mountains"
                            style={{
                                width: "70%",
                                height: "auto",
                                borderRadius: "2px"
                            }}
                        />

                        {/* THE GREY LEAF */}
                        <img
                            src={leafPic}
                            alt="decorative leaf"
                            style={{
                                width: "160px", // INCREASED width (was 100px)
                                height: "auto",
                                transform: "rotate(20deg) scale(1.2)", // SCALE makes it feel "zoomed in"
                                // Tinting the orange leaf to #f6f3db
                                filter: "brightness(0) saturate(100%) invert(98%) sepia(10%) saturate(464%) hue-rotate(357deg) brightness(101%) contrast(93%)",
                                opacity: "0.8",
                                marginLeft: "2px" // Adds a little gap so it doesn't touch the photo
                            }}
                        />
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