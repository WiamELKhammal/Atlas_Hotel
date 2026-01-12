import React, { useState } from "react";
import properties from "./properties.json";

const PropertyListingPage = ({ setIsNavOpen }) => {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [selectedLot, setSelectedLot] = useState("");

    const handleRequestClick = (location) => {
        if (setIsNavOpen) setIsNavOpen(false); 
        setSelectedLot(location);
        setIsPanelOpen(true);
    };

    const getImageUrl = (name) => {
        return new URL(`../../assets/${name}`, import.meta.url).href;
    };

    // Shared Styles
    const labelStyle = { fontSize: "10px", fontWeight: "bold", letterSpacing: "1px", color: "#976733", marginBottom: "8px", textTransform: "uppercase" };
    const valueStyle = { fontSize: "16px", margin: 0, fontFamily: "FannGrotesquePro, serif" };
    
    // UPDATED: Input text set to pure white
    const inputStyle = { 
        width: "100%", 
        padding: "12px 0", 
        backgroundColor: "transparent", 
        border: "none", 
        borderBottom: "1px solid #ffffff", 
        color: "#ffffff", // This makes the typed text white
        marginBottom: "20px", 
        outline: "none", 
        fontSize: "14px" 
    };

    return (
        <div style={{ backgroundColor: "#fffbe7", padding: "80px 5%", color: "#456a4b", position: "relative", minHeight: "100vh" }}>
            
            {/* INJECTED STYLE: This ensures placeholders are also bright white */}
            <style>
                {`
                    input::placeholder, textarea::placeholder {
                        color: #ffffff !important;
                        opacity: 0.8; /* Slightly transparent so it looks like a hint */
                    }
                `}
            </style>

            {/* INTRO SECTION */}
            <div style={{ maxWidth: "100%", marginBottom: "60px" }}>
                <p style={{ fontSize: "22px", lineHeight: "1.5", marginBottom: "40px", fontFamily: "FannGrotesquePro, serif", maxWidth: "800px" }}>
                    Within this once-in-a-generation residential community nestled along a 20-mile mountaintop ridge of the award-winning Atlas Resort, find your place.
                </p>
            </div>

            {/* LISTINGS GRID */}
            <div style={{ width: "100%" }}>
                {properties.map((item) => (
                    <div key={item.id} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr 1fr", alignItems: "center", gap: "30px", padding: "40px 0", borderBottom: "1px solid #dcd9c0" }}>
                        <img src={getImageUrl(item.image)} alt={item.location} style={{ width: "100%", height: "auto", display: "block" }} />
                        <div><p style={labelStyle}>TYPE</p><p style={valueStyle}>{item.type}</p></div>
                        <div><p style={labelStyle}>DETAILS</p><p style={valueStyle}>{item.details}</p></div>
                        <div><p style={labelStyle}>LOCATION</p><p style={valueStyle}>{item.location}</p></div>
                        <div><p style={labelStyle}>PRICE</p><p style={{ ...valueStyle, fontWeight: "bold" }}>{item.price}</p></div>
                        <div style={{ textAlign: "right" }}>
                            <button 
                                onClick={() => handleRequestClick(item.location)}
                                style={{ border: "1px solid #456a4b", background: "transparent", color: "#456a4b", padding: "12px 20px", fontSize: "12px", fontWeight: "bold", cursor: "pointer", textTransform: "uppercase" }}
                            >
                                Request Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- SIDE RIGHT PANEL --- */}
            {isPanelOpen && (
                <div 
                    onClick={() => setIsPanelOpen(false)}
                    style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.3)", zIndex: 999 }}
                />
            )}

            <div style={{
                position: "fixed", top: 0, right: isPanelOpen ? 0 : "-500px", width: "450px", height: "100%",
                backgroundColor: "#456a4b", color: "#ffffff", padding: "60px 40px", zIndex: 1000,
                transition: "right 0.5s cubic-bezier(0.77, 0, 0.175, 1)", boxShadow: "-10px 0 30px rgba(0,0,0,0.1)",
                overflowY: "auto"
            }}>
                <button onClick={() => setIsPanelOpen(false)} style={{ position: "absolute", top: "20px", right: "20px", background: "none", border: "none", color: "white", fontSize: "24px", cursor: "pointer" }}>✕</button>
                
                <h2 style={{ fontSize: "32px", fontFamily: "serif", marginBottom: "5px" }}>Inquire</h2>
                <p style={{ fontSize: "18px", marginBottom: "40px", opacity: 0.9 }}>Lot #{selectedLot.replace(/\D/g, "") || selectedLot}</p>

                <form onSubmit={(e) => e.preventDefault()}>
                    <input type="text" placeholder="First Name*" style={inputStyle} required />
                    <input type="text" placeholder="Last Name*" style={inputStyle} required />
                    <input type="email" placeholder="Email*" style={inputStyle} required />
                    <input type="tel" placeholder="Phone*" style={inputStyle} required />
                    <input type="text" placeholder="Zip/Postal Code*" style={inputStyle} required />
                    <textarea placeholder="Message*" style={{ ...inputStyle, height: "80px", resize: "none", borderBottom: "1px solid #ffffff" }} required />

                    <div style={{ display: "flex", gap: "12px", marginBottom: "15px", alignItems: "flex-start", fontSize: "11px", lineHeight: "1.4" }}>
                        <input type="checkbox" id="sms" style={{ accentColor: "#ffffff" }} />
                        <label htmlFor="sms" style={{ color: "#ffffff" }}>I AGREE TO RECEIVE SMS UPDATES AND COMMUNICATIONS</label>
                    </div>

                    <div style={{ display: "flex", gap: "12px", marginBottom: "30px", alignItems: "flex-start", fontSize: "11px", lineHeight: "1.4" }}>
                        <input type="checkbox" id="privacy" style={{ accentColor: "#ffffff" }} required />
                        <label htmlFor="privacy" style={{ color: "#ffffff" }}>I HAVE READ, AND I AGREE AND CONSENT TO THE TERMS OF THE SRGA LP PRIVACY POLICY*</label>
                    </div>

                    <button type="submit" style={{
                        width: "100%", padding: "15px", backgroundColor: "transparent", border: "1px solid white",
                        color: "white", textTransform: "uppercase", fontWeight: "bold", cursor: "pointer", letterSpacing: "1px"
                    }}>
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PropertyListingPage;