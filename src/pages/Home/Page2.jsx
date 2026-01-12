import React from "react";

const Page2 = () => {
  return (
    <div
      className="container-fluid"
      style={{
        backgroundColor: "#fffbe7",
        height: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          paddingLeft: "15%",
          paddingRight: "15%",
          textAlign: "center",
        }}
      >
        {/* Subtitle */}
        <h1
          style={{
            fontFamily: "FannGrotesquePro, serif",
            fontSize: "12px",
            letterSpacing: "3px",
            fontWeight: 400, 
            color: "#976733ff",
            marginBottom: "10px",
          }}
        >
          ATLAS LODGE
        </h1>

        {/* Main paragraph */}
        <h1
          style={{
            fontFamily: "FannGrotesquePro, serif",
            fontSize: "36.88px",
            lineHeight: "1.2",
            color: "#456a4b",
            textAlign: "center",
          }}
        >
          Among Virginia’s Blue Ridge mountains, a once in a generation residential community that reflects and celebrates Atlas’s 12,000 private acres and the way of life they inspire.
        </h1>

        
      </div>
    </div>
  );
};

export default Page2;
