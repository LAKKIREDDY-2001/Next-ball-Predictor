import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './ChatRoom.css';

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const EMOJIS = ['🔥', '💪', '⚔️', '🏏', '👑', '😂'];

export default function ChatRoom({ match_id = 'upcoming', teams = ['Team1', 'Team2'] }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [team, setTeam] = useState('neutral');
  const [username, setUsername] = useState('');


useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await axios.get(`${API_URL}/chat/${match_id}`);
        setMessages(res.data.messages || []);
      } catch (e) {
        console.error('Chat fetch error:', e);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [match_id]);

const sendMessage = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/chat/${match_id}`, { 
        message: input, 
        team: team, 
        user: username || 'Fan' 
      });
      console.log('Message sent:', res.data);
      setInput('');
    } catch (e) {
      console.error('Chat error:', e);
    }
    setLoading(false);
  };

  const addReaction = useCallback((msgId, emoji) => {
    axios.post(`${API_URL}/chat/${match_id}/${msgId}/react`, null, { params: { emoji } })
      .catch(e => console.error('Reaction error:', e));
  }, [match_id]);

  return (
    <div className="chat-room">
      <div className="chat-header">
        <h3>Pre-Match Fan War: {teams.join(' vs ')}</h3>
        <div className="team-selector">
          <button className={`team-btn ${team === teams[0] ? 'active' : ''}`} onClick={() => setTeam(teams[0])}>
            {teams[0]} 🔥
          </button>
          <button className={`team-btn ${team === 'neutral' ? 'active' : ''}`} onClick={() => setTeam('neutral')}>
            ⚖️ Neutral
          </button>
          <button className={`team-btn ${team === teams[1] ? 'active' : ''}`} onClick={() => setTeam(teams[1])}>
            {teams[1]} 💪
          </button>
        </div>
      </div>
      <div className="messages">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.team}`}>
            <div className="user">{msg.user} ({msg.team})</div>
            <div className="text">{msg.message}</div>
            <div className="emojis">{msg.emojis?.map((e, i) => <span key={i}>{e}</span>)}</div>
            <div className="reactions">
              {EMOJIS.map(emoji => (
                <button key={emoji} onClick={() => addReaction(msg.id, emoji)}>{emoji}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="input-area">
        <input 
          className="username-input"
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          placeholder="Handle (Fan)"
        />
        <input 
          className="message-input"
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Predict the match... Team1 will crush! 🔥"
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button onClick={sendMessage} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
}
