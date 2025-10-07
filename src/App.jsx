import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Recipe from "./pages/Recipe";
import RecipeDescription from "./pages/RecipeDescription";
import './App.css';
import Favroute from "./pages/Favroute";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Recipe />} />
        <Route path="/recipe/:id" element={<RecipeDescription />} />
        <Route path="/favorite" element={<Favroute />} />

       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
