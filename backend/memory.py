from google.cloud import firestore
import os
from dotenv import load_dotenv
env_path = os.path.join(os.path.dirname(__file__), '..', '.env')
load_dotenv(dotenv_path=env_path)
try:
    db = firestore.Client(project=os.getenv("GOOGLE_CLOUD_PROJECT"))
except Exception as e:
    print(f"Firestore not available: {e}. Using in-memory storage.")
    db = None
predictions = {}
def save_prediction(match_id, ball_number, prediction, actual_outcome=None):
    if db is None:
        key = f"{match_id}_{str(ball_number).replace('.', '_')}"
        predictions[key] = {
            "match_id": match_id,
            "ball_number": str(ball_number),
            "prediction": prediction,
            "actual_outcome": actual_outcome
        }
        return
    try:
        doc_ref = db.collection("predictions").document(
            f"{match_id}_{str(ball_number).replace('.', '_')}"
        )
        doc_ref.set({
            "match_id": match_id,
            "ball_number": str(ball_number),
            "prediction": prediction,
            "actual_outcome": actual_outcome,
            "timestamp": firestore.SERVER_TIMESTAMP
        }, merge=True)
    except Exception as e:
        print(f"Firestore save error: {e}")
def get_past_predictions(match_id, limit=10):
    if db is None:
        past = [v for k, v in predictions.items() if k.startswith(match_id + '_')]
        return sorted(past, key=lambda x: x['ball_number'], reverse=True)[:limit]
    try:
        docs = (
            db.collection("predictions")
            .where("match_id", "==", match_id)
            .order_by("timestamp", direction=firestore.Query.DESCENDING)
            .limit(limit)
            .stream()
        )
        return [doc.to_dict() for doc in docs]
    except Exception as e:
        print(f"Firestore read error: {e}")
        return []
def get_prediction_accuracy(match_id):
    if db is None:
        records = [v for k, v in predictions.items() if v.get('match_id') == match_id and v.get('actual_outcome')]
        if not records:
            return 0
        correct = sum(
            1 for r in records if r.get("actual_outcome") == get_top_prediction(r.get("prediction"))
        )
        return round((correct / len(records)) * 100, 1) if records else 0
    try:
        docs = (
            db.collection("predictions")
            .where("match_id", "==", match_id)
            .where("actual_outcome", "!=", None)
            .stream()
        )
        records = [doc.to_dict() for doc in docs]
        if not records:
            return 0
        correct = sum(
            1 for r in records if r.get("actual_outcome") == get_top_prediction(r.get("prediction"))
        )
        return round((correct / len(records)) * 100, 1)
    except:
        return 0
def get_top_prediction(prediction):
    if not prediction:
        return None
    keys = ["dot_ball","single","double","boundary_4","six","wicket","wide_noball"]
    return max(keys, key=lambda k: prediction.get(k, 0))

# Chat functions
import uuid
import time
chats = {}
def send_chat_message(match_id, message, team="neutral", user="Fan"):
    if db is None:
        if match_id not in chats:
            chats[match_id] = []
        msg_id = str(uuid.uuid4())
        chats[match_id].append({
            "id": msg_id,
            "message": message,
            "team": team,
            "user": user,
            "timestamp": time.time(),
            "emojis": []
        })
        return msg_id
    try:
        doc_ref = db.collection("chats").document(match_id).collection("messages").add({
            "message": message,
            "team": team,
            "user": user,
            "timestamp": firestore.SERVER_TIMESTAMP,
            "emojis": []
        })
        return doc_ref[1].id
    except Exception as e:
        print(f"Chat save error: {e}")
        return None

def get_chat_messages(match_id, limit=50):
    if db is None:
        messages = chats.get(match_id, [])
        return sorted(messages, key=lambda x: x['timestamp'])[:limit]
    try:
        docs = (
            db.collection("chats").document(match_id).collection("messages")
            .order_by("timestamp", direction=firestore.Query.ASCENDING)
            .limit(limit)
            .stream()
        )
        return [{"id": doc.id, **doc.to_dict()} for doc in docs]
    except Exception as e:
        print(f"Chat read error: {e}")
        return []

def add_reaction(match_id, message_id, emoji):
    if db is None:
        for msg in chats.get(match_id, []):
            if msg['id'] == message_id:
                msg['emojis'].append(emoji)
                break
        return
    try:
        db.collection("chats").document(match_id).collection("messages").document(message_id).update({
            "emojis": firestore.ArrayUnion([emoji])
        })
    except Exception as e:
        print(f"Reaction error: {e}")

