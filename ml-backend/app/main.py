from fastapi import FastAPI,UploadFile,File
from app.util import validate
from app.schema import PostResponse
from app.inference import runInference
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

load_dotenv()
backend_url = os.getenv("BACKEND_URL")
origins = [
    backend_url,
]
app=FastAPI(title="Botani-ML-Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, 
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],
)

@app.post("/identify",response_model = PostResponse)
async def identify(image: UploadFile = File(...)):

    validate(image)

    result= runInference(image)

    return PostResponse(
        **result
    )

