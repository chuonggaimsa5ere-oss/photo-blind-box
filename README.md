# 照片盲盒 (Photo Blind Box)

A React + FastAPI application for managing local photos with a swipe-to-clean interface.

## 🏗 Architecture

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS.
- **Backend**: Python 3.9+, FastAPI (for metadata & stats sync).
- **Mobile**: Capacitor (planned for native iOS/Android packaging).

## 🚀 Getting Started

### Prerequisites

- Node.js & npm (for frontend)
- Python 3.9+ (for backend)

### 1. Start the Backend

```bash
# From project root
python3 -m venv venv
source venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload
```
*Backend runs at http://localhost:8000*
*Health Check: http://localhost:8000/*

### 2. Start the Frontend

```bash
# In a new terminal
npm install
npm run dev
```
*Frontend runs at http://localhost:5173*

## 📱 Mobile Development (Capacitor)

*Note: Requires Node environment to be fully set up.*

1. Initialize Capacitor:
   ```bash
   npx cap init
   ```
2. Add Platforms:
   ```bash
   npm install @capacitor/android @capacitor/ios
   npx cap add android
   npx cap add ios
   ```
3. Sync Project:
   ```bash
   npm run build
   npx cap sync
   ```

## 🧪 Verification

1. Open Web App.
2. Swipe cards -> Check Backend logs for `/api/v1/sync/actions` calls.
3. Check Stats -> See `/api/v1/user/stats` response.
