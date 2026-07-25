from flask import Blueprint, request, jsonify
from database import get_db
from werkzeug.security import generate_password_hash, check_password_hash


auth_bp = Blueprint("auth", __name__)


# ---------------- SIGNUP ----------------

@auth_bp.route("/signup", methods=["POST"])
def signup():

    data = request.json

    email = data["email"].strip()
    password = data["password"]

    hashed_password = generate_password_hash(
        password,
        method="pbkdf2:sha256"
    )

    db = get_db()

    try:

        db.execute(
            "INSERT INTO users(email,password) VALUES (?,?)",
            (email, hashed_password)
        )

        db.commit()

        return jsonify({
            "message": "Account created successfully"
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }),400


# ---------------- LOGIN ----------------

@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.json

    email = data["email"].strip()
    password = data["password"]

    db = get_db()

    user = db.execute(
        "SELECT * FROM users WHERE email=?",
        (email,)
    ).fetchone()

    if user and check_password_hash(user["password"], password):

        return jsonify({
            "message":"Login successful",
            "user":email
        })

    return jsonify({
        "error":"Invalid credentials"
    }),401


# ---------------- CHANGE PASSWORD ----------------

@auth_bp.route("/change-password", methods=["POST"])
def change_password():

    data = request.json

    email = data["email"].strip()
    current_password = data["currentPassword"]
    new_password = data["newPassword"]

    db = get_db()

    user = db.execute(
        "SELECT * FROM users WHERE email=?",
        (email,)
    ).fetchone()

    if not user:
        return jsonify({
            "error":"User not found"
        }),404

    if not check_password_hash(user["password"], current_password):
        return jsonify({
            "error":"Current password is incorrect"
        }),401

    hashed_password = generate_password_hash(
        new_password,
        method="pbkdf2:sha256"
    )

    db.execute(
        "UPDATE users SET password=? WHERE email=?",
        (hashed_password, email)
    )

    db.commit()

    return jsonify({
        "message":"Password changed successfully"
    })