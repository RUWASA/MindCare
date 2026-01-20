
from flask import Blueprint, request, jsonify

assessment = Blueprint("assessment", __name__)

# PHQ-9 Questions
PHQ_QUESTIONS = [
    "Little interest or pleasure in doing things?",
    "Feeling down, depressed, or hopeless?",
    "Trouble falling or staying asleep, or sleeping too much?",
    "Feeling tired or having little energy?",
    "Poor appetite or overeating?",
    "Feeling bad about yourself?",
    "Trouble concentrating on things?",
    "Moving or speaking slowly or being restless?",
    "Thoughts that you would be better off dead or hurting yourself?"
]

# Send questions to frontend
@assessment.route("/questions", methods=["GET"])
def get_questions():
    return jsonify({"questions": PHQ_QUESTIONS})


# Calculate PHQ score
@assessment.route("/phq9", methods=["POST"])
def phq9_result():
    data = request.json
    answers = data.get("answers", [])

    score = sum(answers)

    if score <= 4:
        level = "Minimal Depression"
        recommendation = {
            "message": "You are doing well 😊",
            "tips": ["Stay active", "Practice mindfulness"],
            "youtube": "https://www.youtube.com/watch?v=inpok4MKVLM"
        }
    elif score <= 9:
        level = "Mild Depression"
        recommendation = {
            "message": "You may feel low sometimes",
            "tips": ["Go for a walk", "Listen to music"],
            "youtube": "https://www.youtube.com/watch?v=ZToicYcHIOU"
        }
    else:
        level = "High Depression Risk"
        recommendation = {
            "message": "Please seek support ❤️",
            "tips": ["Talk to someone you trust", "Consult a counselor"],
            "youtube": "https://www.youtube.com/watch?v=WWloIAQpMcQ"
        }

    return jsonify({
        "score": score,
        "level": level,
        "recommendation": recommendation
    })


# Simple Chatbot
@assessment.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json.get("message", "").lower()

    if "sad" in user_msg:
        reply = "I'm sorry you're feeling sad 💙 I'm here for you."
    elif "stress" in user_msg:
        reply = "Stress happens. Try taking a slow deep breath."
    elif "help" in user_msg:
        reply = "You're not alone. Reaching out can help."
    else:
        reply = "Tell me more about how you're feeling."

    return jsonify({"reply": reply})

