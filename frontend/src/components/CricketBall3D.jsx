import { useRef, useEffect, useState } from "react";
export default function CricketBall3D({ isUpdating }) {
  const ballRef = useRef(null);
  const [ripple, setRipple] = useState(false);
  useEffect(() => {
    if (isUpdating) {
      setRipple(true);
      const t = setTimeout(() => setRipple(false), 1000);
      return () => clearTimeout(t);
    }
  }, [isUpdating]);
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      margin: "20px 0",
      position: "relative",
      height: "130px"
    }}>
      <div style={{
        position: "absolute",
        width: "130px", 
        height: "130px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,255,128,0.08) 0%, transparent 70%)",
        animation: "ballGlowPulse 2s ease-in-out infinite"
      }} />
      {ripple && (
        <div style={{
          position: "absolute",
          width: "110px", 
          height: "110px",
          borderRadius: "50%",
          border: "2px solid #00ff80",
          boxShadow: "0 0 20px #00ff80",
          animation: "rippleExpand 1s ease forwards",
          pointerEvents: "none"
        }} />
      )}
      <div
        ref={ballRef}
        style={{
          width: "80px",
          height: "80px",
          background: "radial-gradient(ellipse at top, #ff4444 0%, #cc0000 50%, #990000 100%)",
          borderRadius: "50%",
          position: "relative",
          boxShadow: [
            "0 10px 30px rgba(255,68,68,0.5)",
            "inset 0 2px 10px rgba(255,255,255,0.2)",
            "inset 5px 5px 10px rgba(0,0,0,0.5)"
          ].join(', '),
          transform: "rotateX(20deg) rotateY(30deg)",
          animation: isUpdating ? "ballSpin 0.5s ease-in-out" : "none"
        }}
      >
        <div style={{
          position: "absolute",
          top: "25%",
          left: "25%",
          width: "50%",
          height: "50%",
          background: "radial-gradient(ellipse, #fff 0%, #ddd 50%, transparent 70%)",
          borderRadius: "50%",
          boxShadow: "inset 0 0 10px rgba(255,255,255,0.6)"
        }} />
      </div>
    </div>
  );
}
