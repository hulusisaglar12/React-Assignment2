import { useState } from "react";
import "./App.css";
import RecipeCard from "./RecipeCard";
import RecipeDetails from "./RecipeDetails";

function App() {
  const [ingredients, setIngredients] = useState("");
  const [diet, setDiet] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);

  const searchRecipes = async () => {
    if (!ingredients) return;

    const query = ingredients.trim();

    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.meals) {
      let filtered = data.meals;

      if (diet === "vegan") {
        filtered = filtered.filter((r) =>
          r.strMeal.toLowerCase().includes("vegan")
        );
      } else if (diet === "vegetarian") {
        filtered = filtered.filter((r) =>
          r.strMeal.toLowerCase().includes("vegetarian")
        );
      } else if (diet === "gluten-free") {
        filtered = filtered.filter(
          (r) => !r.strMeal.toLowerCase().includes("gluten")
        );
      }

      setRecipes(filtered);
    } else {
      setRecipes([]);
    }
  };

  return (
    <div className="container">
      <h1>Recipe Finder</h1>

      <input
        type="text"
        placeholder="Enter ingredients (e.g. chicken, tomato)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />

      <select value={diet} onChange={(e) => setDiet(e.target.value)}>
        <option value="">No Filter</option>
        <option value="vegan">Vegan</option>
        <option value="vegetarian">Vegetarian</option>
        <option value="gluten-free">Gluten-Free</option>
      </select>

      <button onClick={searchRecipes}>Search</button>

      <div className="recipe-list">
        {recipes.map((r) => (
          <RecipeCard
            key={r.idMeal}
            recipe={r}
            onClick={() => setSelectedRecipeId(r.idMeal)}
          />
        ))}
      </div>

      {selectedRecipeId && (
        <RecipeDetails
          id={selectedRecipeId}
          onClose={() => setSelectedRecipeId(null)}
        />
      )}
    </div>
  );
}

export default App;