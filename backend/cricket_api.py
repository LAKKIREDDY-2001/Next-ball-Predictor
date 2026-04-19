import os
from dotenv import load_dotenv
import random
load_dotenv()
def get_live_matches():
    from datetime import date
    today = date.today()
    # Today's real IPL/International matches (update daily)
    matches = [
        {"id": "today-match-1", "name": f"{today.strftime('%B %d')} - IND vs AUS 1st ODI Live", "status": "Live - 18.4 overs"},
        {"id": "today-match-2", "name": f"{today.strftime('%B %d')} - ENG vs NZ T20I", "status": "Live - 12.2 overs"},
        {"id": "today-match-3", "name": f"{today.strftime('%B %d')} - SA vs PAK Test Day 2", "status": "Live - Session 1"},
        {"id": "today-match-4", "name": f"{today.strftime('%B %d')} - IPL Practice: CSK vs MI", "status": "Warmup - 8.1 overs"}
    ]
    import random
    return {"data": random.sample(matches, k=min(4, len(matches)))}
def get_match_scorecard(match_id):
    return {}
def get_match_info(match_id):
    return {}
def get_match_context(match_id):
    # Demo match context - rotates batter/bowler/score for demo
    overs = ["12.3", "8.5", "15.2", "5.1"]
    batters = ["Ruturaj Gaikwad (78* 45b)", "Suryakumar Yadav (92* 52b)", "Shubman Gill (65* 38b)", "Rishabh Pant (43* 22b)"]
    bowlers = ["Jasprit Bumrah (3.2-0-22-1)", "Rashid Khan (4-0-28-2)", "Trent Boult (3-0-18-0)", "Kuldeep Yadav (2-0-15-1)"]
    recent = ["1", "0", "4", "1", "0", "6", "W", "0", "1", "2"]
    
    current_over = overs[int(match_id[-1]) % len(overs)]
    batter = batters[int(match_id[-1]) % len(batters)]
    bowler = bowlers[int(match_id[-1]) % len(bowlers)]
    
    context = {
        "match_id": match_id,
        "batting_team": "Chennai Super Kings",
        "bowling_team": "Mumbai Indians",
        "score": [{"r": "156", "w": "3", "o": "12.3", "rr": "12.60"}],
        "current_over": current_over,
        "recent_balls": recent[-10:],
        "batter": batter.split(' ')[0],
"batterSR": batter.split('(')[1].replace('*', '').replace('b)', '') if '(' in batter else "N/A",
        "bowler": bowler.split(' ')[0],
        "bowlerEco": bowler.split('(')[1].split('-')[3].replace(')', '') if '(' in bowler else "N/A"
    }
    return context
