const BAR_CONFIG = {
  dot_ball: { label: " DOT", fill: "linear-gradient(90deg,#555,#888)", text: "#888888" },
  single: { label: " SINGLE", fill: "linear-gradient(90deg,#00cc66,#00ff80)", text: "#00ff80" },
  double: { label: " DOUBLE", fill: "linear-gradient(90deg,#0099cc,#00bfff)", text: "#00bfff" },
  boundary_4: { label: " FOUR", fill: "linear-gradient(90deg,#ff4400,#ff8800)", text: "#ff6600" },
  six: { label: " SIX", fill: "linear-gradient(90deg,#cc00cc,#ff00ff)", text: "#ff00ff" },
  wicket: { label: " WICKET", fill: "linear-gradient(90deg,#cc0022,#ff0033)", text: "#ff0033" },
  wide_noball: { label: " WIDE/NB", fill: "linear-gradient(90deg,#ccaa00,#ffd700)", text: "#ffd700" }
};
const KEYS = ["dot_ball","single","double","boundary_4","six","wicket","wide_noball"];
export default function PredictionBars({ prediction }) {
  if (!prediction) return null;
  const topOutcome = KEYS.reduce((a, b) => (prediction[a] || 0) > (prediction[b] || 0) ? a : b);
  return (
    <div className="prediction-container" style={{margin: '20px 0'}}>
      <div className="prediction-title" style={{color: '#00ff80', fontWeight: '700', marginBottom: '12px', textAlign: 'center'}}>
        NEXT BALL PREDICTION
      </div>
      {KEYS.map(key => {
        const val = prediction[key] || 0;
        const cfg = BAR_CONFIG[key];
        const isTop = key === topOutcome;
        return (
          <div key={key} className="pred-row" style={{display: 'flex', alignItems: 'center', marginBottom: '6px'}}>
            <span
              className="pred-label"
              style={{
                width: '80px',
                color: isTop ? cfg.text : "#aaa",
                fontWeight: isTop ? "700" : "400",
                textShadow: isTop ? `0 0 8px ${cfg.text}` : "none",
                fontFamily: "'Share Tech Mono', monospace"
              }}
            >
              {cfg.label}
            </span>
            <div className="pred-bar-bg" style={{flex: 1, height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', marginRight: '8px'}}>
              <div
                className="pred-bar-fill"
                style={{
                  height: '100%',
                  width: `${val}%`,
                  background: cfg.fill,
                  borderRadius: '6px',
                  boxShadow: isTop ? `0 0 14px ${cfg.text}` : "none",
                  transition: 'width 0.5s ease'
                }}
              />
            </div>
            <span style={{minWidth: '30px', color: cfg.text, fontWeight: '600'}}>
              {val}%
            </span>
          </div>
        );
      })}
    </div>
  );
}
