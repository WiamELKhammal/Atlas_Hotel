import React from "react";
import page3pic from "../../assets/estate4.png";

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
                        DREAM BIG                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "28.88px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        marginTop: "0px",
                    }}>
                        The Ideal Setting For Custom
                        Mountain Residences                    </h1>

                    <h1 style={{
                        fontFamily: "FannGrotesquePro, serif",
                        fontSize: "18.9px",
                        lineHeight: "1.5",
                        color: "#456a4b",
                        textAlign: "justify",
                        marginBottom: "40px"
                    }}>
Create a mountain escape seamlessly integrated with its surroundings. A luxurious haven destined to become “the place” — the setting for lifetimes of memories and treasured traditions immersed in nature and the unforgettable experiences it makes possible.

Under the direction of the award-winning Hart Howerton team, our Architectural & Interiors Guild crafted a collective “blueprint” for custom mountain homes of exceptional quality and enduring value.                    </h1>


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