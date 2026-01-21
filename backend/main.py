from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.api import routes

app = FastAPI(title="Photo Blind Box API", version="0.1.0")

# CORS Configuration (Allow Frontend & Mobile)
origins = [
    "http://localhost:5173",  # Vite Dev Server
    "http://127.0.0.1:5173",
    "capacitor://localhost",
    "http://localhost",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routes
app.include_router(routes.router, prefix="/api/v1")

@app.get("/")
def health_check():
    return {"status": "ok", "message": "Backend is running"}
