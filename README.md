```md
# 🌿 ZareeDost MVP

ZareeDost is a mobile MVP application that allows users to scan crop images, analyze plant health, and receive disease diagnosis, remedies, and environmental insights.

---

## 🚀 Features

- 📸 Capture crop images using mobile camera
- 📍 Get user location (latitude & longitude)
- 🤖 Send data to backend for analysis
- 🌦 Receive environmental context (temperature, humidity)
- 💊 Get disease diagnosis and remedies
- 📱 Clean mobile UI built with React Native (Expo)

---

## 🧱 Project Structure

```

ZareeDost-MVP/
│
├── frontend/      # React Native Expo App
│   ├── App.js
│   ├── package.json
│   └── src/screens/
│
├── backend/       # Flask API Server
│   ├── app.py
│   ├── requirements.txt
│   └── temp/
│
└── README.md

````

---

## ⚙️ Frontend Setup (React Native - Expo)

### 1. Navigate to frontend
```bash
cd frontend
````

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npx expo start
```

### 4. Open on phone

* Install **Expo Go** from Play Store
* Scan QR code
* Ensure phone and laptop are on same network (or use tunnel mode)

---

## 🧪 Backend Setup (Flask)

### 1. Navigate to backend

```bash
cd backend
```

### 2. Create virtual environment

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run backend server

```bash
python3 app.py
```

Backend will run at:

```
http://localhost:5000
```

---

## 🌐 Expose Backend (Ngrok)

### 1. Start ngrok

```bash
ngrok http 5000
```

### 2. Copy the HTTPS URL

Example:

```
https://xxxx.ngrok-free.dev
```

---

## 🔗 Connect Frontend to Backend

Update this file:

```
frontend/src/screens/LoadingScreen.js
```

Replace:

```js
const API_BASE_URL = 'YOUR_NGROK_URL';
```

with your actual ngrok URL:

```js
const API_BASE_URL = 'https://xxxx.ngrok-free.dev';
```

---

## 🔁 App Flow

```
Home Screen
   ↓
Camera Screen (capture image + location)
   ↓
Loading Screen (API request)
   ↓
Results Screen (diagnosis + remedy + weather)
```

---

## 📦 API Endpoint

### POST `/api/v1/analyze`

### Request:

* `file` → image file
* `latitude` → string
* `longitude` → string

### Response:

```json
{
  "status": "success",
  "data": {
    "diagnosis": {
      "crop_name": "Wheat",
      "disease_name": "Leaf Rust",
      "confidence": 92.5
    },
    "remedy": {
      "action": "Apply Fungicide",
      "details": "...",
      "organic_alternative": "..."
    },
    "environmental_context": {
      "temperature": 28,
      "humidity": 75,
      "proactive_tip": "..."
    }
  }
}
```

---

## ⚠️ Important Notes

* Ngrok URL changes every time you restart it
* Update frontend API URL when ngrok changes
* Keep backend and ngrok running while testing
* Camera and location only work on real devices (not browser)

---

## 👥 Team Roles

* **Frontend (BS CS)** → React Native App
* **Backend (BS SE)** → Flask API
* **AI (BS AI)** → Disease simulation + knowledge base

---

## 🎯 MVP Scope

This is a functional MVP:

* AI is simulated (dummy logic)
* Weather is currently static (can be upgraded)
* Focus is on full working pipeline

---

## 🛠 Tech Stack

* React Native (Expo)
* Flask (Python)
* Axios (API calls)
* Expo Camera & Location
* Ngrok (tunneling)

---

## 💡 Future Improvements

* Integrate real AI model
* Add real weather API
* Improve UI/UX
* Add database
* Deploy backend to cloud

---

## 📌 Final Note

This project demonstrates a complete working pipeline from:
**Mobile App → API → Processing → Response Display**

Perfect for MVP presentation and future scaling 🚀

```

---
