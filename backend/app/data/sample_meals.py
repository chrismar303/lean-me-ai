from app.schemas.meal import Meal

sample_meals: list[Meal] = [
    Meal(
        id="1",
        name="Grilled Chicken Sandwich",
        restaurant="Sample Grill",
        calories=390,
        protein=35,
        vegetarian=False
    ),
    Meal(
        id="2",
        name="Double Cheeseburger",
        restaurant="Sample Burger",
        calories=740,
        protein=42,
        vegetarian=False
    ),
    Meal(
        id="3",
        name="Bean Burrito",
        restaurant="Sample Tacos",
        calories=380,
        protein=14,
        vegetarian=True
    ),
    Meal(
        id="4",
        name="Chicken Rice Bowl",
        restaurant="Sample Grill",
        calories=580,
        protein=48,
        vegetarian=False
    ),
    Meal(
        id="5",
        name="Garden Salad",
        restaurant="Sample Grill",
        calories=180,
        protein=6,
        vegetarian=True
    ),
    Meal(
        id="6",
        name="Vegetarian Protein Bowl",
        restaurant="Sample Tacos",
        calories=490,
        protein=32,
        vegetarian=True
    )
]