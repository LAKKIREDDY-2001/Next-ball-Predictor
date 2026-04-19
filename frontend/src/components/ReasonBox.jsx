import { useState, useEffect } from "react";
export default function ReasonBox({ reason }) {
  const [displayed, setDisplayed] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  useEffect(() => {
    if (!reason) return;
    setDisplayed("");
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < reason.length) {
        setDisplayed(reason.slice(0, i + 1));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [reason]);
  if (!reason) return null;
  return (
    <div className="reason-box" style={{background: 'rgba(0,191,255,0.08)', border: '1px solid rgba(0,191,255,0.3)', borderRadius: '12px', padding: '16px', margin: '20px 0'}}>
      <div className="reason-label" style={{color: '#00bfff', fontWeight: '700', marginBottom: '8px', fontSize: '0.85rem'}}>
        AI ANALYSIS
      </div>
      <div style={{color: '#fff', fontFamily: "'Share Tech Mono', monospace", lineHeight: '1.4'}}>
        {displayed}
        {isTyping && (
          <span style={{
            display: "inline-block",
            width: "8px",
            height: "14px",
            background: "#00bfff",
            marginLeft: "2px",
            animation: "cursorBlink 0.7s infinite",
            verticalAlign: "middle"
          }} />
        )}
      </div>
    </div>
  );
}
