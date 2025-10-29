import os 
import base64 
import re, time
from mistralai import Mistral
from dotenv import load_dotenv


load_dotenv()

MISTRAL_API_KEY = os.getenv("MISTRAL_API_KEY")

if not MISTRAL_API_KEY:
    raise RuntimeError("Missing MISTRAL_API_KEY in .env")

client = Mistral(api_key=MISTRAL_API_KEY)

def run_mistral_ocr(file_bytes: bytes, mime_type: str="application/pdf")-> str:
    """Send document to Mistral OCR nad return combined markdown result"""
    start = time.time()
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
        pages = getattr(ocr_response, "pages", [])
        markdown_text = "\n\n".join(p.markdown for p in pages)
        
        #quick section + entity extraction (placeholder)
        headings = re.findall(r"^(#+)\s(.+)$",markdown_text, flags=re.M)
        sections = [
            {"id": f"s{i}", "title":h[1], "level": len(h[0])}
            for i, h in enumerate(headings)
        ]
        entities = [
            {"type": "DATE", "text": m.group()}
            for m in re.finditer(r"\b\d{4}-\d{2}-\d{2}\b", markdown_text)
        ]
        
        return {
            "result_markdown": markdown_text or "No OCR content found.",
            "pages": len(pages),
            "duration": round(time.time() - start, 2),
            "sections": sections,
            "entities": entities
        }
    
    except Exception as e:
        return f"OCR Error: {str(e)}"
 