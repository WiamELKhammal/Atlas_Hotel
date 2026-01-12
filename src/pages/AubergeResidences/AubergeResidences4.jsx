import React, { useState } from "react";

// Importing floorplan images
import plan1 from "../../assets/plan1.png";
import plan2 from "../../assets/plan2.png";
import plan3 from "../../assets/plan3.png";
import plan4 from "../../assets/plan4.png";
import plan5 from "../../assets/plan5.png";
import plan6 from "../../assets/plan6.png";

const Page12 = () => {
    const [selectedPlan, setSelectedPlan] = useState("3-Bedroom");

    // Mapping bedrooms to your specific images
    const floorplanData = {
        "3-Bedroom": { main: plan1, lower: plan2 },
        "4-Bedroom": { main: plan3, lower: plan4 },
        "5-Bedroom": { main: plan5, lower: plan6 }
    };

    const options = ["3-Bedroom", "4-Bedroom", "5-Bedroom"];

    return (
        <div style={{
            backgroundColor: "#fffbe7",
            minHeight: "100vh",
            padding: "80px 5%",
            color: "#456a4b",
            fontFamily: "serif"
        }}>
            <h1 style={{ fontSize: "42px", fontWeight: "400", marginBottom: "60px", marginLeft: "12%" }}>
                Floorplan Options
            </h1>

            <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
                
                {/* SIDEBAR NAVIGATION */}
                <div style={{ width: "150px", flexShrink: 0, paddingTop: "20px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "30px", opacity: 0.6 }}>
                        FLOORPLANS
                    </p>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        {options.map((opt) => (
                            <li 
                                key={opt}
                                onClick={() => setSelectedPlan(opt)}
                                style={{
                                    fontSize: "11px",
                                    marginBottom: "15px",
                                    cursor: "pointer",
                                    transition: "all 0.3s ease",
                                    fontWeight: selectedPlan === opt ? "600" : "400",
                                    opacity: selectedPlan === opt ? 1 : 0.3,
                                    color: "#456a4b",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px"
                                }}
                            >
                                {selectedPlan === opt && <span style={{ fontSize: "11px" }}>●</span>}
                                {opt}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* FLOORPLAN VIEWPORT */}
                <div style={{ display: "flex", gap: "20px", flex: 1 }}>
                    
                    {/* Main Floor Column */}
                    <div style={{ flex: 1, textAlign: "left" }}>

                        <div style={{  padding: "30px", minHeight: "500px", display: "flex", alignItems: "center" }}>
                            <img 
                                key={`${selectedPlan}-main`} // Key ensures animation re-triggers on change
                                src={floorplanData[selectedPlan].main} 
                                alt="Main Floor" 
                                style={{ width: "100%", height: "auto", animation: "fadeIn 0.6s ease" }} 
                            />
                        </div>
                    </div>

                    {/* Lower Level Column */}
                    <div style={{ flex: 1, textAlign: "left" }}>

                        <div style={{ padding: "30px", minHeight: "500px", display: "flex", alignItems: "center" }}>
                            <img 
                                key={`${selectedPlan}-lower`} 
                                src={floorplanData[selectedPlan].lower} 
                                alt="Lower Level" 
                                style={{ width: "100%", height: "auto", animation: "fadeIn 0.6s ease" }} 
                            />
                        </div>
                    </div>
                </div>
            </div>

            <style>
                {`
                    @keyframes fadeIn {
                        from { opacity: 0; transform: scale(0.98); }
                        to { opacity: 1; transform: scale(1); }
                    }
                `}
            </style>
        </div>
    );
};

export default Page12;