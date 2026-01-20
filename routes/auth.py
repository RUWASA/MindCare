
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from database import users
import bcrypt

auth = Blueprint("auth", __name__)

@auth.route("/register", methods=["POST"])
def register():
    data = request.json
    hashed = bcrypt.hashpw(data["password"].encode(), bcrypt.gensalt())
    users.insert_one({"email": data["email"], "password": hashed})
    return jsonify({"msg": "User Registered"})

@auth.route("/login", methods=["POST"])
def login():
    data = request.json
    user = users.find_one({"email": data["email"]})
    if user and bcrypt.checkpw(data["password"].encode(), user["password"]):
        token = create_access_token(identity=data["email"])
        return jsonify(access_token=token)
    return jsonify({"msg": "Invalid credentials"}), 401
