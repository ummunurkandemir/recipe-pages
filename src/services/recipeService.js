import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const categoryMap = {
    breakfast: "Breakfast",
    lunch: "Chicken",
    dinner: "Beef",
    dessert: "Dessert",
    snack: "Seafood",
};

export async function getRecipes(category) {
    try {
        const apiCategory = categoryMap[category];

        const { data } = await axios.get(
            `${BASE_URL}/filter.php?c=${apiCategory}`
        );

        const firstTen = data.meals.slice(0, 10);

        const recipes = await Promise.all(
            firstTen.map(async (meal) => {
                const { data } = await axios.get(
                    `${BASE_URL}/lookup.php?i=${meal.idMeal}`
                );

                return data.meals[0];
            })
        );

        return recipes;
    } catch (error) {
        console.error("Recipe fetch error:", error);
        return [];
    }
}