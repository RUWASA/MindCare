from flask import Blueprint, request, jsonify

chat_bp = Blueprint("chat", __name__)

@chat_bp.route("/", methods=["POST"])
def chat():
    data = request.get_json()
    msg = data.get("message", "").lower()

    if "sad" in msg:
        reply = "I'm really sorry you're feeling sad 💙. Want to talk about it?"
    elif "stress" in msg:
        reply = "Stress can feel overwhelming. Try slow deep breathing."
    elif "happy" in msg:
        reply = "That's great to hear 😊 What made you feel happy?"
    else:
        reply = "I'm here for you. Tell me more."

    return jsonify({"reply": reply})
