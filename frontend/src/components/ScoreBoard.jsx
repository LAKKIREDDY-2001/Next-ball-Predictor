export default function ScoreBoard({ context }) {
  if (!context) return null;
  const score = context.score?.[0] || {};
  const score2 = context.score?.[1] || {};
  return (
    <div className="scoreboard" style={{marginBottom: '16px'}}>
      <div className="score-teams" style={{display: 'flex', justifyContent: 'space-between', color: '#00ff80', fontWeight: '700', marginBottom: '4px'}}>
        <span>{context.batting_team || "TEAM A"}</span>
        <span style={{color: '#aaa'}}>VS</span>
        <span>{context.bowling_team || "TEAM B"}</span>
      </div>
      <div className="score-detail" style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#aaa'}}>
        <span>{score.r || 0}/{score.w || 0}</span>
        <span>OVER {context.current_over || "0.0"}</span>
        <span>RR: {score.rr || "0.00"}</span>
      </div>
    </div>
  );
}
