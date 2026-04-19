export default function LivePulse({ isLive, lastUpdated }) {
  return (
    <div className="live-pulse" style={{display: 'flex', alignItems: 'center', background: 'rgba(0,255,128,0.1)', border: '1px solid #00ff80', borderRadius: '20px', padding: '8px 16px', marginBottom: '20px'}}>
      <div
        className="pulse-dot"
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: isLive ? "#00ff80" : "#444",
          boxShadow: isLive ? "0 0 10px #00ff80" : "none",
          marginRight: '8px',
          animation: isLive ? "pulse 1.5s infinite" : "none"
        }}
      />
      <span
        className="live-text"
        style={{ 
          color: isLive ? "#00ff80" : "#444",
          fontWeight: '700',
          fontSize: '0.9rem'
        }}
      >
        {isLive ? "● LIVE" : "○ OFFLINE"}
      </span>
      {isLive && lastUpdated && (
        <span style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "0.7rem",
          color: "#888",
          marginLeft: "12px"
        }}>
          {lastUpdated}
        </span>
      )}
    </div>
  );
}
