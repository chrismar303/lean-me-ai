from pydantic import BaseModel, Field

class Meal(BaseModel):
  id: str = Field(min_length=1)
  name: str = Field(min_length=1)
  restaurant: str = Field(min_length=1)
  calories: int = Field(gt=0, strict=True)
  protein: int = Field(ge=0, strict=True)
  vegetarian: bool = Field(strict=True)