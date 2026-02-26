import { useEffect, useState } from "react";

function RecipeDetails({ id, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const loadDetails = async () => {
      const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
      const res = await fetch(url);
      const data = await res.json();
      setDetails(data.meals[0]);
    };

    loadDetails();
  }, [id]);

  if (!details) {
    return (
      <div className="details-overlay">
        <div className="details-box">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = details[`strIngredient${i}`];
    if (ing) ingredients.push(ing);
  }

  return (
    <div className="details-overlay">
      <div className="details-box">
        <button onClick={onClose}>Close</button>

        <h2>{details.strMeal}</h2>

        <img
          src={details.strMealThumb}
          alt={details.strMeal}
          style={{ width: "100%", borderRadius: "10px" }}
        />

        <h3>Ingredients</h3>
        <ul>
          {ingredients.map((ing, index) => (
            <li key={index}>{ing}</li>
          ))}
        </ul>

        <h3>Instructions</h3>
        <p style={{ whiteSpace: "pre-line" }}>{details.strInstructions}</p>
      </div>
    </div>
  );
}

export default RecipeDetails;