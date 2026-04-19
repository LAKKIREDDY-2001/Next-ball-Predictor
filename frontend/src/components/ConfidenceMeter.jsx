export default function ConfidenceMeter({ confidence = 0, accuracy = 0 }) {
  const confColor = confidence >= 70 ? "#00ff80" : confidence >= 40 ? "#ffa500" : "#ff0033";
  const accColor = accuracy >= 70 ? "#00ff80" : accuracy >= 40 ? "#ffa500" : "#ff0033";
  return (
    <div className="confidence-meter" style={{margin: '20px 0'}}>
      <div className="conf-label" style={{color: '#00ff80', fontWeight: '700', marginBottom: '12px', textAlign: 'center'}}>
        ORACLE METRICS
      </div>
      <div className="conf-row" style={{display: 'flex', gap: '20px'}}>
        <div className="conf-item" style={{flex: 1}}>
          <div className="conf-item-label" style={{fontSize: '0.75rem', color: '#aaa', marginBottom: '4px'}}>
            AI CONFIDENCE
          </div>
          <div className="conf-bar-bg" style={{height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', marginBottom: '4px'}}>
            <div
              className="conf-bar-fill"
              style={{
                height: '100%',
                width: `${confidence}%`,
                background: `linear-gradient(90deg, ${confColor}88, ${confColor})`,
                borderRadius: '6px',
                boxShadow: `0 0 8px ${confColor}`
              }}
            />
          </div>
          <div className="conf-value" style={{color: confColor, fontWeight: '700'}}>
            {confidence}%
          </div>
        </div>
        <div className="conf-item" style={{flex: 1}}>
          <div className="conf-item-label" style={{fontSize: '0.75rem', color: '#aaa', marginBottom: '4px'}}>
            ACCURACY
          </div>
          <div className="conf-bar-bg" style={{height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', marginBottom: '4px'}}>
            <div
              className="conf-bar-fill"
              style={{
                height: '100%',
                width: `${accuracy}%`,
                background: `linear-gradient(90deg, ${accColor}88, ${accColor})`,
                borderRadius: '6px',
                boxShadow: `0 0 8px ${accColor}`
              }}
            />
          </div>
          <div className="conf-value" style={{color: accColor, fontWeight: '700'}}>
            {accuracy}%
          </div>
        </div>
      </div>
    </div>
  );
}
