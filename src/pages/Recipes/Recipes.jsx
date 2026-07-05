import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import HTMLFlipBook from "react-pageflip";
import { FaSpinner } from "react-icons/fa";
import { getRecipes } from "../../services/recipeService";
import styles from "./Recipes.module.css";

export default function Recipes() {
    const { category } = useParams();
    const navigate = useNavigate();

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRecipes();
    }, [category]);

    async function loadRecipes() {
        setLoading(true);
        const data = await getRecipes(category);
        setRecipes(data);
        setLoading(false);
    }

    if (loading) {
        return (
            <div className={styles.loading}>
                <FaSpinner className={styles.spinner} />
                <p>Loading recipes...</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <button className={styles.back} onClick={() => navigate("/")}>
                ← Back
            </button>

            <HTMLFlipBook
                width={500}
                height={700}
                size="stretch"
                minWidth={350}
                maxWidth={550}
                minHeight={500}
                maxHeight={750}
                maxShadowOpacity={0.5}
                showCover
                drawShadow
                mobileScrollSupport
                flippingTime={800}
            >
                <div className={styles.cover}>
                    <h1>📖</h1>
                    <h2>Recipe Pages</h2>
                    <p>Flip the pages and discover delicious recipes.</p>
                </div>

                {recipes.flatMap((recipe) => [
                    <div key={`${recipe.idMeal}-1`} className={styles.page}>
                        <img src={recipe.strMealThumb} alt={recipe.strMeal} />

                        <h2>{recipe.strMeal}</h2>

                        <div className={styles.tags}>
    {recipe.strCategory && (
        <span className={styles.tag}>{recipe.strCategory}</span>
    )}

    {recipe.strArea && (
        <span className={styles.tag}>{recipe.strArea}</span>
    )}
</div>

                        <h3>Ingredients</h3>

                        <ul>
                            {Array.from({ length: 20 }).map((_, index) => {
                                const ingredient = recipe[`strIngredient${index + 1}`];
                                const measure = recipe[`strMeasure${index + 1}`];

                                if (!ingredient || ingredient.trim() === "") return null;

                                return (
                                    <li key={index}>
                                        {measure} {ingredient}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>,

                    <div key={`${recipe.idMeal}-2`} className={styles.page}>
                        <h2>👩‍🍳 Instructions</h2>

                        <p className={styles.instructions}>
                            {recipe.strInstructions}
                        </p>

                        {recipe.strYoutube && (
                            <a
                                href={recipe.strYoutube}
                                target="_blank"
                                rel="noreferrer"
                                className={styles.youtube}
                            >
                                🎥 Watch on YouTube
                            </a>
                        )}
                    </div>,
                ])}

                <div className={styles.lastPage}>
                    <h2>🍽️ The End</h2>

                    <p>
                        Hope you found a delicious recipe.
                        <br />
                        Come back anytime for more!
                    </p>

                    <button
                        className={styles.homeButton}
                        onClick={() => navigate("/")}
                    >
                        Back to Home
                    </button>
                </div>
            </HTMLFlipBook>
        </div>
    );
}