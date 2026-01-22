from fastapi import UploadFile,HTTPException

allowedImageTypes = ["image/jpeg","image/jpg","image/png"]

def validate(image:UploadFile):

    if image.content_type not in allowedImageTypes :
        raise HTTPException(
            status_code=400, 
            detail="Invalid file type. Only JPG and JPEG images are allowed."
        )
    
    return