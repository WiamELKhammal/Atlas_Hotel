import React from "react";

// Importing images about51 through about58
import img51 from "../../assets/about51.png";
import img52 from "../../assets/about52.png";
import img53 from "../../assets/about53.png";
import img54 from "../../assets/about54.png";
import img55 from "../../assets/about55.png";
import img56 from "../../assets/about56.png";
import img57 from "../../assets/about57.png";
import img58 from "../../assets/about58.png";

const Page10 = () => {
    const images = [img51, img52, img53, img54, img55, img56, img57, img58];

    return (
        <div style={{ 
            backgroundColor: "#fffbe7", 
            margin: 0, 
            padding: 0, 
            overflow: "hidden", 
            width: "100%",
            lineHeight: 0 // CRITICAL: Removes the gap between images and the green div below
        }}>
            <style>
                {`
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-400px * 8))} 
                }

                .marquee-container {
                    display: flex;
                    width: calc(400px * 16);
                    animation: scroll 60s linear infinite;
                }

                .marquee-image {
                    width: 400px;
                    height: 350px;
                    object-fit: cover;
                    padding: 0;
                    margin: 0;
                    flex-shrink: 0;
                    display: block;
                }
                `}
            </style>

            {/* THE AUTO ROLLER */}
            <div style={{ width: "100%", overflow: "hidden", margin: 0, padding: 0 }}>
                <div className="marquee-container">
                    {images.map((img, index) => (
                        <img key={`img-1-${index}`} src={img} alt="Lodge Gallery" className="marquee-image" />
                    ))}
                    {images.map((img, index) => (
                        <img key={`img-2-${index}`} src={img} alt="Lodge Gallery Duplicate" className="marquee-image" />
                    ))}
                </div>
            </div>

            {/* LARGE GREEN RECTANGLE */}
            <div style={{
                backgroundColor: "#456a4b",
                width: "100%",
                height: "60px", // Adjust height as needed
                margin: 0,
                padding: 0,
                display: "block"
            }}>
                {/* You can put text or other content inside this green box if needed */}
            </div>
        </div>
    );
};

export default Page10;