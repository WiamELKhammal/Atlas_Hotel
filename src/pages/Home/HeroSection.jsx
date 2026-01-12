import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import heroImage from "../../assets/jbel2.png";

const HeroSection = () => {
  const [scrollAnimation, setScrollAnimation] = useState(null);

  useEffect(() => {
    fetch("/animations/scrollDown.json")
      .then((res) => res.json())
      .then((data) => setScrollAnimation(data));
  }, []);

  return (
    <section
      style={{
        height: "100vh",
        width: "100vw",
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BLACK SHADE OVERLAY */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 1,
        }}
      ></div>
      <br></br>
      <br></br>


      {/* HERO CONTENT */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "white",
          padding: "0 20px",
        }}
      >
        <h1
          style={{
            fontFamily: "FannGrotesquePro, serif",
            fontSize: "56px",
            lineHeight: "61.6px",
            fontWeight: 400,
          }}
        >
          A Mountain Home
        </h1>
        <h1
          style={{
            fontFamily: "FannGrotesquePro, serif",
            fontSize: "56px",
            lineHeight: "61.6px",
            fontWeight: 400,
          }}
        >
          For <span style={{ display: "inline-block", transform: "skewX(-12deg)" }}>All</span> Seasons
        </h1>

        <p
          style={{
            fontFamily: "FannGrotesquePro, serif",
            fontSize: "10px",
            lineHeight: "12px",
            fontWeight: 500,
            letterSpacing: "1px",
            marginTop: "10px",
          }}
        >
          SCROLL TO EXPLORE
        </p>
        <br></br>

        {/* LOTTIE ANIMATION */}
        {scrollAnimation && (
          <div style={{ width: 50, height: 50, marginTop: "10px" }}>
            <Lottie animationData={scrollAnimation} loop={true} />
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
