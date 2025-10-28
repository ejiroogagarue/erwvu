from fastapi import FastAPI
from routers import ocr 
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

app= FastAPI()

# Allow CORS for frontend dev 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers 
app.include_router(ocr.router, prefix="/ocr", tags=["OCR"])

app.get("/")
def read_root():
    return {"message": "OCR API is running"}