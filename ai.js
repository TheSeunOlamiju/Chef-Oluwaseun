
export async function getRecipeFromClaude(ingredientsArr) {
    try {
        const response = await fetch("/api/recipe/claude", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ingredients: ingredientsArr,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Claude request failed");
        }

        return data.recipe;

    } catch (error) {
        console.error("Claude error:", error);
        throw error;
    }
}
