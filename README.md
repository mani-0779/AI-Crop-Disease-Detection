# 🌾 AI Crop Disease Detection & Treatment Suggestion

An AI-powered web application built as a **first-year B.Tech project** to explore how Artificial Intelligence can be applied to a real-world agricultural problem.

The system analyzes a crop/leaf image using a deep-learning image classification model and provides a predicted disease along with basic treatment, prevention, and fertilizer suggestions.

> **Project status:** Educational prototype / first-year project

## 📌 Problem Statement

Crop diseases can reduce crop quality and yield when they are not identified early. Farmers may not always have immediate access to agricultural experts.

This project explores a simple solution:

**Upload a crop image → Analyze it with AI → Identify the disease class → Display guidance**

## 🎯 Objectives

* Detect crop diseases from leaf images.
* Provide a simple and accessible web interface.
* Display prediction confidence.
* Provide basic treatment and prevention information.
* Make the application usable on laptops and mobile devices.
* Learn practical AI, Python, Flask, and web-development concepts.

## ✨ Features

* 🌿 AI-based crop image classification
* 📷 Image upload
* 🤖 Deep-learning prediction
* 📊 Prediction confidence
* 💊 Treatment suggestion
* 🛡️ Prevention suggestion
* 🌱 Fertilizer/nutrient guidance
* 📱 Mobile-friendly interface
* 🌐 Flask web application
* 🚫 No farmer login required for the current version

## 🧠 AI Model

The project uses **MobileNetV2 transfer learning** for image classification.

### Model pipeline

```text
Crop / Leaf Image
        ↓
Image Resize (224 × 224)
        ↓
Pixel Preprocessing
        ↓
MobileNetV2
        ↓
Feature Extraction
        ↓
Global Average Pooling
        ↓
Dense Layer
        ↓
Softmax
        ↓
Predicted Class
```

### Model details

* Architecture: MobileNetV2
* Learning approach: Transfer Learning
* Input size: 224 × 224 pixels
* Output: 16 classes
* Classes: 15 disease categories + Healthy
* Optimizer: Adam
* Loss function: Sparse Categorical Crossentropy

## 🌱 Supported Classes

The current model contains 16 classes:

1. Healthy
2. Powdery Mildew
3. Leaf Rust
4. Bacterial Blight
5. Downy Mildew
6. Anthracnose
7. Early Blight
8. Late Blight
9. Septoria Leaf Spot
10. Fusarium Wilt
11. Cercospora Leaf Spot
12. Root Rot
13. Mosaic Virus
14. Smut
15. Black Spot
16. Leaf Curl

> **Note:** "Healthy" is a classification class, not a disease.

## 🛠️ Technologies Used

### AI / Machine Learning

* Python
* TensorFlow
* Keras
* MobileNetV2
* NumPy
* Pillow

### Backend

* Flask

### Frontend

* HTML
* CSS
* JavaScript

### Development

* Visual Studio Code
* Git
* GitHub
* GitHub Desktop

## 📂 Project Structure

```text
AI-Crop-Disease-Detection/
│
├── app.py
├── model_training.py
├── download_images.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── static/
│   ├── script.js
│   └── style.css
│
└── templates/
    ├── base.html
    └── index.html
```

### Files not stored in GitHub

The following are intentionally excluded because they are large, temporary, or environment-specific:

```text
model.h5
dataset/
uploads/
venv/
.venv/
__pycache__/
```

## ⚙️ How the Application Works

### Step 1 — Image Upload

The user selects a crop or leaf image.

### Step 2 — Image Processing

The image is resized to the model's required input size.

### Step 3 — AI Prediction

The trained MobileNetV2-based model analyzes visual features and predicts one of the supported classes.

### Step 4 — Result

The application displays:

* Predicted disease/class
* Confidence percentage
* Treatment suggestion
* Prevention suggestion
* Fertilizer guidance

## 🚀 Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/mani-0779/AI-Crop-Disease-Detection.git
cd AI-Crop-Disease-Detection
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate it on Windows

```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Add the trained model

The trained `model.h5` file is not stored in this GitHub repository because it exceeds GitHub's normal individual-file size limit.

Place the trained model here:

```text
AI-Crop-Disease-Detection/
└── model.h5
```

### 6. Run the application

```bash
python app.py
```

### 7. Open the application

```text
http://127.0.0.1:5000
```

## 🧪 Training the Model

The training script is:

```text
model_training.py
```

The training dataset is intentionally excluded from GitHub.

Expected local structure:

```text
dataset/
└── train/
    ├── Healthy/
    ├── Powdery Mildew/
    ├── Leaf Rust/
    ├── Bacterial Blight/
    ├── Downy Mildew/
    ├── Anthracnose/
    ├── Early Blight/
    ├── Late Blight/
    ├── Septoria Leaf Spot/
    ├── Fusarium Wilt/
    ├── Cercospora Leaf Spot/
    ├── Root Rot/
    ├── Mosaic Virus/
    ├── Smut/
    ├── Black Spot/
    └── Leaf Curl/
```

Run:

```bash
python model_training.py
```

The training script generates the trained model:

```text
model.h5
```

## 📊 Current Results

During the initial training experiment, the model reached approximately **93.5% training accuracy** after 10 epochs.

This is **training accuracy**, not a measure of real-world accuracy.

Real-world performance can differ substantially because field images may contain different lighting, backgrounds, crop varieties, camera quality, disease stages, and other factors.

## ⚠️ Limitations

This is an educational prototype and has several limitations:

* The current dataset is limited compared with real agricultural datasets.
* Training accuracy should not be treated as real-world diagnostic accuracy.
* The supported disease categories are limited.
* Treatment information is general guidance and should be verified with qualified agricultural experts and local recommendations.
* The model may perform poorly on images that differ significantly from its training data.

## 🔮 Future Improvements

Planned upgrades include:

* Better and larger datasets
* Separate training, validation, and test datasets
* Data augmentation
* Model fine-tuning
* Improved confidence handling
* Disease severity estimation
* Telugu language support
* Voice assistance
* Camera-based mobile capture
* Weather-based agricultural recommendations
* Farmer history and analytics
* Improved database architecture
* Cloud deployment
* Android application
* Automated model evaluation

## 🎓 Project Background

This project was created during the **first year of B.Tech** as a practical attempt to use AI to solve a real-world agricultural problem.

The project helped develop practical knowledge in:

* Artificial Intelligence
* Deep Learning
* Computer Vision
* Python
* Flask
* Frontend development
* Git and GitHub
* Debugging and problem solving

## 📜 Disclaimer

This application is intended for **educational and experimental purposes**. Predictions and treatment suggestions should not be considered a substitute for professional agricultural diagnosis or locally approved crop-management recommendations.

## 👨‍💻 Author

**Manikanta Yadav**

B.Tech — Computer Science & Engineering (AI/ML)

## 📄 License

This project currently does not specify an open-source license.
