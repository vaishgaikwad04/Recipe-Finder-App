import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Favroute = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  // Remove from favorites
  const removeFavorite = (id) => {
    const updated = favorites.filter((recipe) => recipe.idMeal !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="max-w-6xl mx-auto p-6 mt-6 font-sans">


      {/* Title */}
      <h1 className="text-3xl font-bold text-[#fc6052ff] mb-6">
        My Favorite Recipes
      </h1>

      {favorites.length === 0 ? (
        <p className="text-gray-600">No favorites added yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((recipe) => (
            <div
              key={recipe.idMeal}
              className="shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              {/* Image, Title, and Description should all link to detail page */}
              <Link
                to={`/recipe/${recipe.idMeal}`}
                className="no-underline text-inherit"
              >
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-[#fc6052ff] text-lg font-semibold mb-2 hover:underline">
                    {recipe.strMeal}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {recipe.strInstructions}
                  </p>
                </div>
              </Link>

              {/* Remove button stays outside of Link */}
              <div className="px-4 pb-4">
                <button
                  onClick={() => removeFavorite(recipe.idMeal)}
                  className="mt-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
            {/* Back Button on Left */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-block mt-24 text-[#fc6052ff] font-medium hover:underline"
        >
          ← Back to Recipes
        </Link>
      </div>
    </div>
  );
};

export default Favroute;
