# AI Face Expression Detector (React + MediaPipe)

A simple **AI-based Facial Expression Detection Web App** built using **ReactJS** and **MediaPipe Tasks Vision**.
The application accesses the user's webcam, detects facial landmarks, and identifies basic emotions like **Happy, Sad, Surprised, Angry, and Neutral**.

---

# 🚀 Features

* Real-time webcam access
* Face landmark detection using MediaPipe
* Expression detection using facial geometry
* Simple React UI
* Button-triggered emotion detection
* Lightweight AI model running in the browser

---

# 🧠 How It Works

The system works in the following steps:

1. The browser accesses the **user's webcam** using `getUserMedia()`.
2. Video frames are captured from the webcam.
3. **MediaPipe FaceLandmarker model** detects facial landmarks.
4. The model returns **468 facial landmark points**.
5. Specific facial points (mouth corners, lips, etc.) are extracted.
6. Distances between these points are calculated.
7. Based on predefined **threshold values**, the emotion is detected.
8. The detected emotion is displayed in the UI.

---

# 🏗️ Project Architecture

```
User Camera
     ↓
React Video Component
     ↓
MediaPipe FaceLandmarker Model
     ↓
468 Face Landmarks
     ↓
Feature Extraction (mouth width / mouth open)
     ↓
Emotion Logic
     ↓
React State Update
     ↓
UI Display
```

---

# 📦 Installation

Clone the repository:

```
git clone https://github.com/your-username/face-expression-detector.git
```

Navigate into the project:

```
cd face-expression-detector
```

Install dependencies:

```
npm install
```

Install MediaPipe vision tasks:

```
npm install @mediapipe/tasks-vision
```

Start the development server:

```
npm run dev
```

---

# 📂 Project Structure

```
src
 ├── components
 │     └── FaceExpression.jsx
 │
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

---

# 📄 Main Component

`FaceExpression.jsx` handles:

* Camera initialization
* MediaPipe model loading
* Facial landmark detection
* Emotion classification

---

# 🎯 Emotion Detection Logic

The emotion detection is based on facial geometry:

| Emotion   | Condition              |
| --------- | ---------------------- |
| Happy     | Mouth width large      |
| Surprised | Mouth open wide        |
| Sad       | Mouth width small      |
| Angry     | Eyebrow closer to eyes |
| Neutral   | Default state          |

Example logic:

```
Happy      → mouthWidth > 0.06
Surprised  → mouthOpen > 0.05
Sad        → mouthWidth < 0.035
```

These thresholds are calculated using **normalized landmark coordinates** returned by MediaPipe.

---

# 🧩 Key Technologies

* ReactJS
* MediaPipe Tasks Vision
* Web APIs (getUserMedia)
* JavaScript
* Computer Vision

---

# 📚 MediaPipe Model Used

Face Landmarker model:

```
face_landmarker.task
```

This model detects:

* 468 facial landmarks
* face geometry
* head pose
* blendshapes (advanced feature)

---

# ⚡ Possible Improvements

* Real-time emotion detection
* Emotion confidence scores
* TensorFlow emotion model integration
* Face mesh visualization
* Emotion analytics dashboard
* Multi-face detection

---

# 🧪 Example Expressions to Test

Try making these expressions in front of the camera:

🙂 Smile → Happy
😲 Open mouth → Surprised
😐 Neutral face → Neutral

---

# 🔬 Future Scope

This system can be extended to build:

* AI Interview Analysis Tools
* Attention Detection Systems
* Online Proctoring AI
* Emotion Analytics Dashboard
* Human–Computer Interaction Systems

---

# 👨‍💻 Author

Developed as a **Computer Vision + React AI project** to understand MediaPipe and real-time facial analysis.

---

# ⭐ License

MIT License

---

