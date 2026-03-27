from flask import Flask, jsonify, request
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

TEMP_DIR = "temp"
os.makedirs(TEMP_DIR, exist_ok=True)

@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "ZareeDost API is running"})

@app.route("/api/v1/analyze", methods=["POST"])
def analyze():
    try:
        file = request.files.get("file")
        latitude = request.form.get("latitude")
        longitude = request.form.get("longitude")

        if not file or not latitude or not longitude:
            return jsonify({
                "status": "error",
                "message": "Image, latitude, and longitude are required."
            }), 400

        file_path = os.path.join(TEMP_DIR, "uploaded_photo.jpg")
        file.save(file_path)

        response_data = {
            "status": "success",
            "data": {
                "diagnosis": {
                    "crop_name": "Wheat",
                    "disease_name": "Leaf Rust",
                    "confidence": 92.5
                },
                "remedy": {
                    "action": "Apply Fungicide",
                    "details": "Spray Propiconazole 25% EC at the rate of 200ml per acre mixed in 100 liters of water.",
                    "organic_alternative": "Apply Neem oil extract (5%)."
                },
                "environmental_context": {
                    "temperature": 28,
                    "humidity": 75,
                    "proactive_tip": "High humidity favors rust spread. Ensure proper drainage in the field."
                }
            }
        }

        return jsonify(response_data), 200

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
