import React, { useState } from "react";
import bathroomImg from "../../assets/bit.png";

const Page11 = () => {
    // State to track which index is open. null means all are closed.
    const [openIndex, setOpenIndex] = useState(null);

    const features = [
        {
            title: "Rooms where every detail maximizes breathtaking views",
            answer: "Our floor-to-ceiling windows and strategic orientations ensure that the Blue Ridge Mountains are the first thing you see every morning."
        },
        {
            title: "Turn-key, top to bottom",
            answer: "From custom furniture to high-end appliances, your home is ready for immediate enjoyment the moment you receive the keys."
        },
        {
            title: "Three, four, and five bedroom floor plans",
            answer: "Flexible layouts designed to accommodate families of all sizes with spacious communal areas and private retreats."
        },
        {
            title: "Terraces & screened porches",
            answer: "Enjoy the fresh mountain air without the elements. Our screened porches offer year-round outdoor living space."
        },
        {
            title: "Ensuite bath, freestanding tub, and bay window",
            answer: "Master suites feature spa-like bathrooms with luxury fixtures and views that turn a bath into a sanctuary."
        },
        {
            title: "Gourmet kitchens & entertaining space",
            answer: "Equipped with professional-grade appliances and open-plan designs perfect for hosting intimate dinners or large gatherings."
        }
    ];

    const toggleAccordion = (index) => {
        // If clicking the one that is already open, close it. Otherwise, open the new one.
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div style={{
            backgroundColor: "#fffbe7",
            padding: "100px 10%",
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            gap: "80px",
            minHeight: "100vh" // Increased to account for expanding content
        }}>
            {/* LEFT COLUMN: ACCORDION LIST */}
            <div style={{ flex: 1.2 }}>
                <h2 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "42px",
                    color: "#456a4b",
                    marginBottom: "50px",
                    fontWeight: "400"
                }}>
                    Features / Facilities
                </h2>

                <div style={{ borderTop: "1px solid #dcd9c0" }}>
                    {features.map((item, index) => (
                        <div key={index} 
                            onClick={() => toggleAccordion(index)}
                            style={{
                                borderBottom: "1px solid #dcd9c0",
                                cursor: "pointer",
                                overflow: "hidden"
                            }}
                        >
                            {/* Header Row */}
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: "25px 0",
                            }}>
                                <span style={{
                                    fontFamily: "FannGrotesquePro, serif",
                                    fontSize: "18px",
                                    color: "#456a4b",
                                    fontWeight: "400",
                                    maxWidth: "80%"
                                }}>
                                    {item.title}
                                </span>
                                <span style={{
                                    fontSize: "24px",
                                    color: "#456a4b",
                                    fontWeight: "300",
                                    transform: openIndex === index ? "rotate(45deg)" : "rotate(0deg)",
                                    transition: "transform 0.3s ease"
                                }}>
                                    +
                                </span>
                            </div>

                            {/* Expandable Answer Content */}
                            <div style={{
                                maxHeight: openIndex === index ? "200px" : "0px",
                                opacity: openIndex === index ? 1 : 0,
                                transition: "all 0.4s ease-in-out",
                                paddingBottom: openIndex === index ? "25px" : "0px"
                            }}>
                                <p style={{
                                    fontFamily: "FannGrotesquePro, serif",
                                    fontSize: "16px",
                                    lineHeight: "1.6",
                                    color: "#456a4b",
                                    margin: 0
                                }}>
                                    {item.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT COLUMN: FEATURED IMAGE */}
            <div style={{ flex: 1, position: "sticky", top: "100px" }}>
                <div style={{
                    position: "relative",
                    boxShadow: "20px 20px 60px rgba(0,0,0,0.05)"
                }}>
                    <img
                        src={bathroomImg}
                        alt="Bathroom Facility"
                        style={{
                            width: "100%",
                            height: "auto",
                            display: "block",
                            objectFit: "cover"
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Page11;