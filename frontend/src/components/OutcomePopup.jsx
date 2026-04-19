export default function OutcomePopup({ outcome }) {
  if (!outcome) return null;
  const config = {
    six: { number: "6", label: "SIX!!!", color: "#ff00ff" },
    boundary_4: { number: "4", label: "FOUR!", color: "#ff6600" },
    wicket: { number: "W", label: "WICKET!", color: "#ff0033" },
    dot_ball: { number: "•", label: "DOT", color: "#888" },
    single: { number: "1", label: "SINGLE", color: "#00ff80" },
    double: { number: "2", label: "TWO", color: "#00bfff" }
  };
  const item = config[outcome] || config.dot_ball;
  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      background: 'rgba(0,0,0,0.9)',
      padding: '40px 60px',
      borderRadius: '20px',
      border: `3px solid ${item.color}`,
      boxShadow: `0 0 50px ${item.color}`,
      textAlign: 'center',
      zIndex: 1000,
      fontFamily: "'Orbitron', sans-serif",
      color: item.color,
      textShadow: `0 0 20px ${item.color}`,
      animation: 'popupExplode 0.6s ease-out'
    }}>
      <div style={{fontSize: '3rem', fontWeight: '900', marginBottom: '10px'}}>
        {item.number}
      </div>
      <div style={{fontSize: '1.2rem', fontWeight: '700'}}>
        {item.label}
      </div>
    </div>
  );
}
