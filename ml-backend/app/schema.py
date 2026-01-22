from pydantic import BaseModel
from typing import Optional

class PostResponse(BaseModel):
    plant_code:Optional[int]
    recognised:bool
    confidence:Optional[float]
