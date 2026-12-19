from typing import Literal
from pydantic import BaseModel, ConfigDict, Field

### This was defined in the frontend interface
MealSortOption = Literal["calories-asc", "protein-desc"]

class SearchFilters(BaseModel):
  model_config = ConfigDict(
    validate_by_name=True,
    validate_by_alias=True,
    extra="forbid"
  )

  location: str | None = None
  max_calories: int | None = Field(
    default=None,
    alias="maxCalories",
    gt=0,
    strict=True
  )

  min_protein: int | None = Field(
    default=None,
    alias="minProtein",
    ge=0,
    strict=True
  )
  vegetarian: bool | None = Field(
    default=None,
    strict=True
  )
  sort_by: MealSortOption | None = Field(
    default=None,
    alias="sortBy"
  )