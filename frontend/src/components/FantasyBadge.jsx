const IMPACT_CONFIG = {
  high: {
    label: " HIGH FANTASY IMPACT",
    value: "HIGH",
    color: "#ff0033",
    bg: "rgba(255,0,51,0.12)"
  },
  medium: {
    label: " MEDIUM FANTASY IMPACT", 
    value: "MEDIUM",
    color: "#ffa500",
    bg: "rgba(255,165,0,0.12)"
  },
  low: {
    label: " LOW FANTASY IMPACT",
    value: "LOW",
    color: "#888888",
    bg: "rgba(136,136,136,0.08)"
  }
};
export default function FantasyBadge({ impact = "low" }) {
  const cfg = IMPACT_CONFIG[impact] || IMPACT_CONFIG.low;
  return (
    <div style={{
      background: cfg.bg,
      border: `2px solid ${cfg.color}`,
      color: cfg.color,
      padding: '12px 20px',
      borderRadius: '25px',
      textAlign: 'center',
      margin: '20px 0',
      fontWeight: '700',
      boxShadow: `0 0 20px ${cfg.color}20`,
      fontFamily: "'Share Tech Mono', monospace"
    }}>
      {cfg.label}
    </div>
  );
}
