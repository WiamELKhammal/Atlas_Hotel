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
An unparalleled collection of exquisitely appointed escapes that embody the timeless beauty and rustic elegance of the Blue Ridge Mountains landscape.
        </h1>

        
      </div>
    </div>
  );
};

export default Page2;
