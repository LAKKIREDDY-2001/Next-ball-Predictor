# Next Ball Predictor - Agent Chat Integration TODO

## Plan Breakdown & Progress Tracking

### 1. [✅ DONE] Update backend/gemini_agent.py
   - Added `agent_chat_query(match_id: str, user_message: str)` function
   - Gets match context/past preds, crafts chat prompt, streams adk_agent response

### 2. [PENDING] Update backend/main.py  
   - Add import for agent_chat_query
   - Add POST `/chat/{match_id}/agent` endpoint

### 3. [PENDING] Update frontend/src/components/ChatRoom.jsx
   - Add `isOracleMode` state + "Talk to Oracle" button/toggle
   - Modify `sendMessage`: if oracle mode, POST to /agent endpoint
   - Add agent message class handling in render

### 4. [PENDING] Update frontend/src/components/ChatRoom.css
   - Add `.message.agent` styling (glow/purple)

### 5. [PENDING] Test Integration
   - Backend restart
   - Frontend refresh
   - Test agent responses in chat
   - Verify polling & styling

### 6. [DONE] Mark complete sections as you finish

*Updated by BLACKBOXAI*

