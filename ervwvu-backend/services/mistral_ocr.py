import os 
import base64 
import time
from mistralai import Mistral
from dotenv import load_dotenv


load_dotenv()

MISTRAL_API_KEY = os.getenv("MISTRAL_API_KEY")

if not MISTRAL_API_KEY:
    raise RuntimeError("Missing MISTRAL_API_KEY in .env")

client = Mistral(api_key=MISTRAL_API_KEY)

def run_mistral_ocr(file_bytes: bytes, mime_type: str="application/pdf")-> str:
    """Send document to Mistral OCR nad return combined markdown result"""
    encoded_file = base64.b64encode(file_bytes).decode("utf-8")
    document = {
        "type": "document_url" if mime_type == "application/pdf" else "image_url",
        "document_url": f"data:{mime_type};base64,{encoded_file}"
    }
    
    try:
        ocr_response = client.ocr.process(
            model="mistral-ocr-latest",
            document=document,
            include_image_base64=False # set True if you want ti display image
        )
        # Process response 
        pages = ocr_response.pages if hasattr(ocr_response, "pages") else []
        result_md = "\n\n".join(page.markdown for page in pages)
        
        return result_md or "No OCR content found."
    
    except Exception as e:
        return f"OCR Error: {str(e)}"
 