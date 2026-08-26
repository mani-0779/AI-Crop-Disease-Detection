from flask import Flask, render_template, request, jsonify
import tensorflow as tf
import numpy as np
import os
from werkzeug.utils import secure_filename
from PIL import Image

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
MODEL_PATH = "model.h5"

# Create uploads folder if not exists
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Load trained model
model = tf.keras.models.load_model(MODEL_PATH)

# Classes (must match training order)
class_names = [
    "Anthracnose",
    "Bacterial Blight",
    "Black Spot",
    "Cercospora Leaf Spot",
    "Downy Mildew",
    "Early Blight",
    "Fusarium Wilt",
    "Healthy",
    "Late Blight",
    "Leaf Curl",
    "Leaf Rust",
    "Mosaic Virus",
    "Powdery Mildew",
    "Root Rot",
    "Septoria Leaf Spot",
    "Smut"
]

# Disease info
disease_data = {
    "Healthy":{"treatment":"No treatment needed","prevention":"Maintain proper irrigation","fertilizer":"Balanced NPK"},
    "Powdery Mildew":{"treatment":"Sulfur spray","prevention":"Avoid moisture","fertilizer":"Balanced nutrients"},
    "Leaf Rust":{"treatment":"Fungicide spray","prevention":"Use resistant seeds","fertilizer":"Potassium rich"},
    "Bacterial Blight":{"treatment":"Copper spray","prevention":"Clean tools","fertilizer":"Organic compost"},
    "Downy Mildew":{"treatment":"Metalaxyl spray","prevention":"Improve air flow","fertilizer":"Balanced nutrients"},
    "Anthracnose":{"treatment":"Mancozeb spray","prevention":"Crop rotation","fertilizer":"Compost manure"},
    "Early Blight":{"treatment":"Chlorothalonil spray","prevention":"Remove infected leaves","fertilizer":"Balanced nitrogen"},
    "Late Blight":{"treatment":"Metalaxyl + Mancozeb","prevention":"Avoid water logging","fertilizer":"Balanced NPK"},
    "Septoria Leaf Spot":{"treatment":"Fungicide spray","prevention":"Proper spacing","fertilizer":"Organic fertilizer"},
    "Fusarium Wilt":{"treatment":"Soil fungicide","prevention":"Resistant seeds","fertilizer":"Well drained soil"},
    "Cercospora Leaf Spot":{"treatment":"Carbendazim spray","prevention":"Avoid overhead irrigation","fertilizer":"Balanced fertilizer"},
    "Root Rot":{"treatment":"Improve drainage","prevention":"Avoid overwatering","fertilizer":"Organic matter"},
    "Mosaic Virus":{"treatment":"Remove infected plants","prevention":"Control aphids","fertilizer":"Balanced nutrients"},
    "Smut":{"treatment":"Seed treatment","prevention":"Certified seeds","fertilizer":"Balanced nutrients"},
    "Black Spot":{"treatment":"Neem oil spray","prevention":"Avoid wet leaves","fertilizer":"Balanced NPK"},
    "Leaf Curl":{"treatment":"Insecticide spray","prevention":"Virus resistant seeds","fertilizer":"Balanced nutrients"}
}

def predict_image(path):
    img = Image.open(path).resize((224,224))
    img_array = np.array(img)   
    img_array = np.expand_dims(img_array, axis=0)
    prediction = model.predict(img_array)
    index = np.argmax(prediction)
    confidence = float(np.max(prediction))
    return class_names[index], confidence

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error":"No file uploaded"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error":"No selected file"}), 400

    filename = secure_filename(file.filename)
    path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(path)

    disease, confidence = predict_image(path)
    info = disease_data[disease]

    return jsonify({
        "disease": disease,
        "confidence": round(confidence*100,2),
        "treatment": info["treatment"],
        "prevention": info["prevention"],
        "fertilizer": info["fertilizer"]
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)