export default function PlayerMatchup({ context }) {
  if (!context) return null;
  return (
    <div className="matchup-card" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,255,128,0.2)', borderRadius: '12px', padding: '16px', marginBottom: '20px'}}>
      <div className="player-info" style={{textAlign: 'center'}}>
        <div className="player-role" style={{fontSize: '0.7rem', color: '#00ff80', marginBottom: '4px'}}>BATTER</div>
        <div className="player-name" style={{color: '#fff', fontWeight: '700', marginBottom: '4px'}}>
          {context.batter && context.batter !== "—" ? context.batter : "—"}
        </div>
        <div className="player-stat" style={{fontSize: '0.75rem', color: '#aaa'}}>
          SR: {context.batterSR && context.batterSR !== "—" ? context.batterSR : "—"}
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div className="vs-divider" style={{color: '#00ff80', fontWeight: '900', marginBottom: '4px'}}>VS</div>
        <div style={{width: '1px', height: '30px', background: 'linear-gradient(to bottom, #00ff80, transparent)', marginTop: '4px'}} />
      </div>
      <div className="player-info" style={{textAlign: 'center'}}>
        <div className="player-role" style={{fontSize: '0.7rem', color: '#ff6600', textShadow: '0 0 6px #ff6600', marginBottom: '4px'}}>BOWLER</div>
        <div className="player-name" style={{color: '#fff', fontWeight: '700', marginBottom: '4px'}}>
          {context.bowler && context.bowler !== "—" ? context.bowler : "—"}
        </div>
        <div className="player-stat" style={{fontSize: '0.75rem', color: '#aaa'}}>
          ECO: {context.bowlerEco && context.bowlerEco !== "—" ? context.bowlerEco : "—"}
        </div>
      </div>
    </div>
  );
}
