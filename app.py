from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from routes.auth import auth
from routes.assessment import assessment
from routes.chat import chat_bp   # ✅ correct import

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "mindcare_secret"

CORS(app)
JWTManager(app)

app.register_blueprint(auth, url_prefix="/auth")
app.register_blueprint(assessment, url_prefix="/assessment")
app.register_blueprint(chat_bp, url_prefix="/chat")   # ✅ ONE chat route

if __name__ == "__main__":
    app.run(debug=False, use_reloader=False)
