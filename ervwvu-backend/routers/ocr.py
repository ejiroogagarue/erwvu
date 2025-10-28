# routers/ocr.py

from fastapi import APIRouter, File, UploadFile, HTTPException, Header
from fastapi.responses import JSONResponse
from services.mistral_ocr import run_mistral_ocr
import base64

router = APIRouter()

@router.post("/analyze")
async def analyze_pdf(file: UploadFile = File(...)):
    
    """Accept PDF or image file and return OCR markdown"""
    try:
        contents = await file.read()
        mime_type = file.content_type
        result = run_mistral_ocr(contents, mime_type)
        return JSONResponse(content={"result": result})
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})
    
    
    
def test_analyze():
    return {"message": "OCR analyze endpoint is ready"}
