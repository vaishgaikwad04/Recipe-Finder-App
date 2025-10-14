import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const RecipeDescription = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        setRecipe(res.data.meals[0]);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };
    fetchRecipe();
  }, [id]);

  if (loading)
    return (
      <p className="text-center mt-20 text-lg font-semibold text-gray-600">
        Loading recipe...
      </p>
    );

  if (!recipe)
    return (
      <p className="text-center mt-20 text-lg font-semibold text-gray-600">
        Recipe not found!
      </p>
    );

  // ✅ Split instructions into readable paragraphs
  const formattedInstructions = recipe.strInstructions
    .split(/\r?\n/) // split by line breaks
    .filter((line) => line.trim() !== ""); // remove empty lines

  return (
    <div className="max-w-5xl mx-auto p-6 font-sans">
      {/* Recipe Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="flex-1">
          <h1 className="text-[#fc6052ff] text-3xl font-bold mb-4">
            {recipe.strMeal}
          </h1>

          {/* Instructions */}
          <h2 className="text-xl font-semibold mb-2">Instructions:</h2>
          <div className="text-gray-700 leading-relaxed mb-6 space-y-2">
            {formattedInstructions.map((step, index) => (
              <p key={index}>{step}</p>
            ))}
          </div>

          {/* Ingredients */}
          <h2 className="text-xl font-semibold mb-2">Ingredients:</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {Array.from({ length: 20 }).map((_, i) => {
              const ingredient = recipe[`strIngredient${i + 1}`];
              const measure = recipe[`strMeasure${i + 1}`];
              return ingredient && ingredient.trim() !== "" ? (
                <li key={i}>
                  <span className="font-medium">{ingredient}</span> - {measure}
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </div>

      {/* Back Link */}
      <Link
        to="/"
        className="inline-block mt-10 text-[#fc6052ff] font-medium hover:underline"
      >
        &larr; Back to recipes
      </Link>
    </div>
  );
};

export default RecipeDescription;
