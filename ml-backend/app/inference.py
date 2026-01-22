from fastapi import UploadFile
 
def runInference(image:UploadFile):
    return {
        "plant_code":0,
        "recognised":True,
        "confidence":0.99
    } 