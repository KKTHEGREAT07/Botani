from pydantic import BaseModel
from typing import Optional

class PostResponse(BaseModel):
    recognised:bool
    plant_code:Optional[str]
    confidence:Optional[float]
