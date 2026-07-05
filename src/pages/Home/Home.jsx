import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
    const navigate = useNavigate();

    const categories = [
        { id: "breakfast", title: "Breakfast", emoji: "🍳" },
        { id: "lunch", title: "Lunch", emoji: "🥗" },
        { id: "dinner", title: "Dinner", emoji: "🍝" },
        { id: "dessert", title: "Dessert", emoji: "🍰" },
        { id: "snack", title: "Snacks", emoji: "🥜" },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.book}>
                <h1 className={styles.title}>📖 Recipe Pages</h1>

                <p className={styles.subtitle}>
                    High-protein recipe ideas at your fingertips.
                    <br />
                    Choose a category and start flipping through delicious recipes.
                </p>

                <div className={styles.categories}>
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className={styles.button}
                            onClick={() => navigate(`/recipes/${category.id}`)}
                        >
                            <span>{category.emoji}</span>
                            <span>{category.title}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}