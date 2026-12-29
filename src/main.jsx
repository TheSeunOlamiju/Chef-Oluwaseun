import React from "react";
import ClaudeRecipe from "./components/ClaudeRecipe";
import IngredientList from "./components/IngredientsList";
import { getRecipeFromClaude } from "../ai.js";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);

  const [recipe, setRecipe] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient").trim();

    if (newIngredient) {
      setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
    }
  }

  async function getRecipe() {
    setIsLoading(true);
    try {
      const receivedRecipe = await getRecipeFromClaude(ingredients);
      setRecipe(receivedRecipe);
    } catch (error) {
      console.error("Error generating recipe:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const ingredientsListItems = ingredients.map((ingredient, index) => (
    <li
      key={`${ingredient}-${index}`}
      className="leading-[28px] text-[#475467]"
    >
      {ingredient}
    </li>
  ));

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <form
        action={addIngredient}
        className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
      >
        <input
          type="text"
          placeholder="e.g. Rodo"
          aria-label="Add ingredient"
          name="ingredient"
          className="min-h-10 w-full min-w-0 flex-1 rounded-[6px] border border-[#d1d5db] px-[13px] py-[9px] font-[Arial] text-[13.3333px] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] sm:max-w-[400px]"
        />

        <button
          type="submit"
          className="min-h-10 w-full rounded-[6px] border-0 bg-[#00a71f] font-[Inter,sans-serif] text-sm font-medium text-[#fafaf8] before:mr-[5px] before:content-['+'] sm:w-[150px]"
        >
          Add ingredient
        </button>
      </form>

      <IngredientList
        getRecipe={getRecipe}
        ingredients={ingredients}
        ingredientsListItems={ingredientsListItems}
        isLoading={isLoading}
      />
      <ClaudeRecipe recipe={recipe} />
    </main>

  );
}
