import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CgPentagonUp } from "react-icons/cg";
import { FaHeart } from "react-icons/fa";


const Recipe = () => {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch recipes from API
  const fetchRecipes = async (searchQuery = "") => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`
      );
      setRecipes(res.data.meals || []);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRecipes(""); // fetch default recipes on page load
  }, []);

  // Search
  const handleSearch = () => {
    if (!query) return;
    fetchRecipes(query);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // Save to favorites (localStorage)
  const handleChange = (recipe) => {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    // avoid duplicates
    const exists = favorites.some((fav) => fav.idMeal === recipe.idMeal);
    if (!exists) {
      favorites.push(recipe);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      alert("Recipe added to favorites!");
    } else {
      alert("Already in favorites!");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 mt-2 font-sans">
      {/* Search bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
        <h1 className="text-[#fc6052ff] text-3xl font-bold">Recipe</h1>
        <div className="flex w-full md:w-[550px] mr-7">
          <input
            type="text"
            value={query}
            placeholder="Search a recipe..."
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="px-4 py-2 w-full border-2 border-[#fc6052ff] rounded-l-full outline-none text-gray-700 "
          />
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-[#ff6f61] text-white font-medium rounded-r-full border-2 border-l-0 border-[#ff6f61] hover:bg-[#ff574b] transition-colors "
          >
            Search
          </button>
        </div>
       <Link 
  to="/favorite" 
  className=" mr-4"
  title="Favorite"
>
  <FaHeart color="#fc6052ff"hover:color='#d15d52ff' size={25}/>
</Link>
      </div>

      {/* Loading / No recipes */}
      {loading && (
        <p className="text-center text-gray-600 font-medium">Loading recipes...</p>
      )}
      {!loading && recipes.length === 0 && (
        <p className="text-center text-gray-600 font-medium">No recipes found</p>
      )}

      {/* Recipe cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {recipes.map((recipe) => (
          <div
            key={recipe.idMeal}
            className="shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer"
          >
            {/* Image & title navigate to details */}
            <Link
              to={`/recipe/${recipe.idMeal}`}
              className="no-underline text-inherit"
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-70 object-cover"
              />
            </Link>

            <div className="p-4">
              <Link
              to={`/recipe/${recipe.idMeal}`}
              className="no-underline text-inherit"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-[#fc6052ff] text-lg font-semibold mb-2">
                  {recipe.strMeal}
                </h3>

                {/* PentagonUp icon -> save to favorites */}
                <button onClick={() => handleChange(recipe)}>
                  <CgPentagonUp size={30} color="#fc6052ff" />
                </button>
              </div>
              </Link>

              <p className="text-gray-600 text-sm line-clamp-3">
                {recipe.strInstructions}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recipe;
