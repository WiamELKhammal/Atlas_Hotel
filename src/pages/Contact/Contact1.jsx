import React from "react";
import contactImg from "../../assets/contactus.png";

const Page9 = () => {
    return (
        <div style={{ backgroundColor: "#fffbe7", minHeight: "100vh", paddingBottom: "100px" }}>

            {/* 1. HEADER SECTION */}
            <div style={{
                height: "35vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                padding: "40px 10%",
            }}>
                <br></br>
                <br></br>
                <br></br>

                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "12px",
                    letterSpacing: "3px",
                    fontWeight: 600,
                    color: "#976733ff",
                    marginBottom: "10px",
                    alignSelf: "center"
                }}>
                    CONTACT US
                </h1>
                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "40px",
                    lineHeight: "1.2",
                    color: "#456a4b",
                    alignSelf: "center"
                }}>
                    Reach The Mountains
                </h1>
            </div>

            {/* 2. SPLIT CONTENT SECTION */}
            <div style={{
                display: "flex",
                width: "100%",
                alignItems: "flex-start", // Aligns children to the top
                gap: "60px"
            }}>

                {/* LEFT SIDE: IMAGE */}
                <div style={{
                    flex: "0 0 50%",
                    height: "110vh",
                    position: "sticky",
                    top: "0",
                    paddingLeft: "5%",
                }}>
                    <img
                        src={contactImg}
                        alt="Atlas Construction"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                </div>

                {/* RIGHT SIDE: TEXT & FORM */}
                <div style={{
                    flex: 1,
                    paddingRight: "10%",
                    paddingTop: "0", // FIXED: Changed from 20px to 0 to match image top
                    color: "#456a4b",
                    fontFamily: "FannGrotesquePro, serif"
                }}>
                    {/* FIXED: Added marginTop 0 to align with image top edge */}
                    <p style={{ fontSize: "22px", lineHeight: "1.7", marginBottom: "30px", marginTop: "0" }}>
                        Construction is well underway — with the first residences available Summer 2026.
                        With only 25 finely furnished Auberge Residences and just 26 homesites within
                        The Estates, the time to act is now. One-of-kind mountain residences start at $5.8 million.
                    </p>

                    <p style={{ fontSize: "16px", marginBottom: "40px" }}>
                        Simply share a few details below, and we’ll be in touch soon.
                    </p>

                    <form style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                        <div style={{ display: "flex", gap: "20px" }}>
                            <input type="text" placeholder="First Name*" style={inputStyle} />
                            <input type="text" placeholder="Last Name*" style={inputStyle} />
                        </div>
                        <input type="email" placeholder="Email*" style={inputStyle} />
                        <input type="tel" placeholder="Phone*" style={inputStyle} />
                        <input type="text" placeholder="Zip/Postal Code*" style={inputStyle} />

                        <div>
                            <label style={labelStyle}>What are you interested in?</label>
                            <select style={inputStyle}>
                                <option>Select</option>
                                <option>Auberge Residences</option>
                                <option>Estate Lots</option>
                                <option>Both</option>
                            </select>
                        </div>

                        <div>
                            <label style={labelStyle}>How did you hear about us?*</label>
                            <select style={inputStyle}>
                                <option>Select</option>
                                <option>Auberge referral</option>
                                <option>Broker/ agent referral</option>
                                <option>Online Search</option>
                                <option>Sotheby's International Realty</option>
                                <option>Guest of Atlas</option>
                            </select>
                        </div>

                        <textarea placeholder="Tell us more" style={{ ...inputStyle, height: "80px" }}></textarea>

                        <div style={{ fontSize: "11px", display: "flex", flexDirection: "column", gap: "12px", opacity: 0.8 }}>
                            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                                <input type="checkbox" style={{ accentColor: "#456a4b" }} /> I AGREE TO RECEIVE SMS UPDATES AND COMMUNICATIONS
                            </label>
                            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                                <input type="checkbox" style={{ accentColor: "#456a4b" }} /> I HAVE READ, AND I AGREE AND CONSENT TO THE TERMS OF THE SRGA LP PRIVACY POLICY*
                            </label>
                        </div>

                        <button type="submit" style={submitButtonStyle}>
                            SUBMIT
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

const inputStyle = {
    width: "100%",
    padding: "15px 0",
    border: "none",
    borderBottom: "1px solid rgba(69, 106, 75, 0.3)",
    backgroundColor: "transparent",
    outline: "none",
    fontFamily: "inherit",
    fontSize: "14px",
    color: "#456a4b"
};

const labelStyle = {
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    color: "#456a4b"
};

const submitButtonStyle = {
    backgroundColor: "#456a4b",
    color: "white",
    padding: "18px",
    border: "none",
    cursor: "pointer",
    letterSpacing: "2px",
    fontWeight: "bold",
    marginTop: "20px",
    fontSize: "12px",
    transition: "all 0.3s ease"
};

export default Page9;