import React from "react";

const Page5 = () => {
    const videoId = "kcfs1-ryKWE";
    
    return (
        <div
            className="container-fluid"
            style={{
                backgroundColor: "#000",
                height: "100vh", 
                width: "100vw",  
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
                

                position: "relative"
            }}
        >
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none", 
                zIndex: 1
            }}>
                <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1`}
                    title="Background Video"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    style={{
                        transform: "scale(1.5)", 
                        width: "100vw",
                        height: "56.25vw", 
                        minHeight: "100vh",
                        minWidth: "177.77vh"
                    }}
                ></iframe>
            </div>

   
            
            {/* Soft Dark Overlay to make text readable */}
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.3)", // Darkens the video slightly
                zIndex: 1
            }}></div>
        </div>
    );
};

export default Page5;