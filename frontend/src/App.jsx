import { useState, useEffect, useRef } from "react";
import axios from "axios";
import ScoreBoard from "./components/ScoreBoard";
import PredictionBars from "./components/PredictionBars";
import CricketBall3D from "./components/CricketBall3D";
import OutcomePopup from "./components/OutcomePopup";
import PlayerMatchup from "./components/PlayerMatchup";
import ReasonBox from "./components/ReasonBox";
import LivePulse from "./components/LivePulse";
import ConfidenceMeter from "./components/ConfidenceMeter";
import FantasyBadge from "./components/FantasyBadge";
import ChatRoom from "./components/ChatRoom";
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";
const OUTCOME_KEYS = ["dot_ball","single","double","boundary_4","six","wicket","wide_noball"];
function getTopOutcome(prediction) {
  if (!prediction) return null;
  return OUTCOME_KEYS.reduce((a, b) => (prediction[a] || 0) > (prediction[b] || 0) ? a : b);
}
export default function App() {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [popup, setPopup] = useState(null);
  const [lastOutcome, setLastOutcome] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const intervalRef = useRef(null);
  // Load live matches on mount
  useEffect(() => {
    axios.get(`${API_URL}/live-matches`)
      .then(res => setMatches(res.data.data || []))
      .catch(() => setMatches([]));
  }, []);
  // Poll predictions every 5 seconds when match selected
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (!selectedMatch) return;
    const fetchPrediction = () => {
      setIsUpdating(true);
      axios.get(`${API_URL}/predict/${selectedMatch}`)
        .then(res => {
          setData(res.data);
          setLastUpdated(new Date().toLocaleTimeString());
          setIsUpdating(false);
        })
        .catch(() => setIsUpdating(false));
    };
    fetchPrediction();
    intervalRef.current = setInterval(fetchPrediction, 5000);
    return () => clearInterval(intervalRef.current);
  }, [selectedMatch]);
  const selectMatch = (match) => {
    setSelectedMatch(match.id);
    setData(null);
  };

  if (matches.length === 0) {
    return (
      <div className="app-container">
        <div className="content-wrapper" style={{textAlign: 'center', padding: '20px'}}>
          <h1 className="neon-title">No Live Matches</h1>
          <p style={{color: '#00ff80', fontFamily: 'Orbitron'}}>Get ready for the action! Chat with fans:</p>
          <ChatRoom match_id="upcoming-csk-vs-mi" teams={['CSK', 'MI']} />
        </div>
      </div>
    );
  }
  return (
    <div className="app-container">
      <div className="content-wrapper">
        <h1 className="neon-title">NEXT BALL ORACLE</h1>
        <div className="match-selector">
          {matches.slice(0, 5).map(match => (
            <button key={match.id} onClick={() => selectMatch(match)} className="match-btn">
              {match.name}
            </button>
          ))}
        </div>
        {data && (
          <>
            <LivePulse isLive={true} lastUpdated={lastUpdated} />
            <ScoreBoard context={data.match_context} />
            <PlayerMatchup context={data.match_context} />
            <CricketBall3D isUpdating={isUpdating} />
            <PredictionBars prediction={data.prediction} />
            <ConfidenceMeter confidence={data.prediction?.confidence || 0} accuracy={data.accuracy || 0} />
            <FantasyBadge impact={data.prediction?.fantasy_impact} />
            <ReasonBox reason={data.prediction?.reason} />
            <div style={{ marginTop: '20px' }}>
              <ChatRoom 
                match_id={selectedMatch} 
                teams={[data.match_context.batting_team || 'Team A', data.match_context.bowling_team || 'Team B']} 
              />
            </div>
          </>
        )}
        {loading && <div>Loading...</div>}
      </div>
    </div>
  );
}
