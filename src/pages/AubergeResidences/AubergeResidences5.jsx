import React from "react";
// Import high-quality icons from Lucide set
import { 
    LuArmchair, 
    LuTrees, 
    LuUtensilsCrossed, 
    LuImage, 
    LuLayers 
} from "react-icons/lu";

const Page11 = () => {
    const designIcons = [
        { label: "Fully furnished and equipped", icon: <LuArmchair /> },
        { label: "Expansive patios and covered terraces", icon: <LuTrees /> },
        { label: "Outdoor dining areas & BBQs", icon: <LuUtensilsCrossed /> },
        { label: "Artwork, furniture and window treatments", icon: <LuImage /> },
        { label: "Pierre Frey fabrics", icon: <LuLayers /> }
    ];

    return (
        <div style={{ 
            backgroundColor: "#fffbe7", 
            minHeight: "auto", 
            width: "100%", 
            color: "#456a4b",
            padding: "100px 10%" 
        }}>
            <div style={{ 
                display: "flex", 
                flexDirection: "row", 
                gap: "100px",
                alignItems: "flex-start" 
            }}>
                
                {/* LEFT COLUMN: PARAGRAPHS */}
                <div style={{ flex: 1.3 }}>
                    <h2 style={{ 
                        fontFamily: "FannGrotesquePro, serif", 
                        fontSize: "42px", 
                        marginBottom: "40px", 
                        fontWeight: "400" 
                    }}>
                        Design + Details
                    </h2>
                    
                    <p style={{ 
                        fontSize: "28px", 
                        lineHeight: "1.3", 
                        marginBottom: "35px",
                        fontFamily: "FannGrotesquePro, serif"
                    }}>
                        Designed by the visionary Hart Howerton, these unique retreats blend traditional mountain vernacular with modern luxury.
                    </p>

                    <div style={{ opacity: 0.9 }}>
                        <p style={{ 
                            fontSize: "16px", 
                            lineHeight: "1.8", 
                            marginBottom: "25px",
                            fontFamily: "FannGrotesquePro, serif"
                        }}>
                            Intentionally designed to be both a gathering place for reconnection and celebration and a serene escape for luxurious rejuvenation, the residences are highlighted by native wood, stone, textures, and hues that reflect the surrounding landscape.
                        </p>
                        
                        <p style={{ 
                            fontSize: "16px", 
                            lineHeight: "1.8",
                            fontFamily: "FannGrotesquePro, serif"
                        }}>
                            Owners indulge in various tiered levels of membership for unparalleled access to resort facilities and services — dining venues, wellbeing facilities, wellness at Auberge, and a world of outdoor adventure — from award-winning golf courses and hiking trails to horseback riding.
                        </p>
                    </div>
                </div>

                {/* RIGHT COLUMN: ICON LIST */}
                <div style={{ flex: 0.7, paddingTop: "80px" }}>
                    {designIcons.map((item, index) => (
                        <div key={index} style={{ 
                            display: "flex", 
                            alignItems: "center", 
                            gap: "20px", 
                            marginBottom: "30px",
                            borderBottom: "1px solid rgba(69, 106, 75, 0.1)", 
                            paddingBottom: "15px"
                        }}>
                            <span style={{ 
                                fontSize: "24px", 
                                display: "flex", 
                                alignItems: "center",
                                color: "#456a4b" 
                            }}>
                                {item.icon}
                            </span>
                            <span style={{ 
                                fontSize: "17px", 
                                fontWeight: "500", 
                                fontFamily: "FannGrotesquePro, serif" 
                            }}>
                                {item.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Page11;