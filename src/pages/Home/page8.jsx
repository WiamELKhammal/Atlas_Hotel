import React, { useRef } from "react";
// IMPORT YOUR IMAGES
import exp1 from "../../assets/about.png";
import exp2 from "../../assets/availability.png";
import exp4 from "../../assets/estates.png";
import exp5 from "../../assets/experiences.png";
import exp6 from "../../assets/contact.png"; 

const Page8 = () => {
    const scrollRef = useRef(null);

    const galleryData = [
        { title: "About Atlas Lodge", img: exp1 },
        { title: "Availability", img: exp2 },
        { title: "The Estates", img: exp4 },
        { title: "Experiences", img: exp5 },
        { title: "Contact", img: exp6 }
    ];

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (direction === "left") {
            current.scrollBy({ left: -window.innerWidth * 0.3, behavior: "smooth" });
        } else {
            current.scrollBy({ left: window.innerWidth * 0.3, behavior: "smooth" });
        }
    };

    return (
        <div style={{ backgroundColor: "#fffbe7", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

            {/* 1. HEADER SECTION */}
            <div style={{ padding: "80px 10% 40px 10%" }}>
                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "40px",
                    lineHeight: "1.2",
                    color: "#456a4b",
                    margin: "0",
                }}>
                    More Atlas
                </h1>
            </div>

            {/* 2. IMAGE GALLERY SECTION */}
            <div
                ref={scrollRef}
                style={{
                    display: "flex",
                    overflowX: "auto",
                    gap: "10px",
                    padding: "0 2% 20px 2%", // REDUCED bottom padding from 80px to 20px
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    scrollSnapType: "x proximity"
                }}
                className="hide-scrollbar"
            >
                {galleryData.map((item, index) => (
                    <div
                        key={index}
                        className="card-container"
                        style={{
                            minWidth: "calc(25% - 10px)",
                            height: "70vh",
                            position: "relative",
                            cursor: "pointer",
                            overflow: "hidden",
                            scrollSnapAlign: "start"
                        }}
                    >
                        <img
                            src={item.img}
                            alt={item.title}
                            className="card-image"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                transition: "transform 0.6s ease-in-out"
                            }}
                        />

                        <div style={{
                            position: "absolute",
                            bottom: "30px",
                            left: "20px",
                            color: "white",
                            fontFamily: "FannGrotesquePro, serif",
                            fontSize: "18px",
                            zIndex: 2,
                            textShadow: "0px 2px 4px rgba(0,0,0,0.3)"
                        }}>
                            {item.title}
                        </div>
                    </div>
                ))}
            </div>

            {/* 3. NAVIGATION ARROWS */}
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "20px",
                marginTop: "10px", // PULLS arrows closer to the gallery
                paddingBottom: "60px" // Adds space at the very bottom of the page
            }}>
                <button onClick={() => scroll("left")} style={arrowStyle}>&larr;</button>
                <span style={{ color: "#456a4b", opacity: 0.3, fontSize: "20px" }}>/</span>
                <button onClick={() => scroll("right")} style={arrowStyle}>&rarr;</button>
            </div>

            <style>{`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .card-container:hover .card-image { transform: scale(1.08); }
            `}</style>
        </div>
    );
};

const arrowStyle = {
    background: "none",
    border: "none",
    color: "#456a4b",
    cursor: "pointer",
    fontSize: "24px", // Made arrows slightly larger for better balance
    padding: "5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
};

export default Page8;