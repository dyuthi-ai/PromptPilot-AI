from flask import Flask
from flask_cors import CORS

from routes.chat import chat_bp
from routes.auth import auth_bp
app = Flask(__name__)

CORS(app)

app.register_blueprint(chat_bp)
app.register_blueprint(auth_bp)

@app.route("/")
def home():
    return {
        "message": "Backend Running"
    }


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)