from flask import Blueprint, request, jsonify
from services.groq_service import get_ai_response

chat_bp = Blueprint("chat", __name__)


@chat_bp.route("/chat", methods=["POST"])
def chat():

    try:

        data = request.get_json()

        message = data.get("message", "")

        print("Received Request")

        print("Message Length:", len(message))

        reply = get_ai_response(message)

        return jsonify({
            "reply": reply
        })

    except Exception as e:

        print("ERROR:", e)

        return jsonify({
            "error": str(e)
        }), 500