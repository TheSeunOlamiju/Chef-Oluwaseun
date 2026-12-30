import express from "express";
import dotenv from "dotenv";
import Anthropic from "@anthropic-ai/sdk";

dotenv.config();

const app = express();
app.use(express.json());

// Check that your Claude API key exists
if (!process.env.ANTHROPIC_API_KEY) {
  throw new Error("Missing ANTHROPIC_API_KEY in your .env file");
}

// Connect to Claude
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `
You are a helpful recipe assistant.

You receive a list of ingredients and suggest a recipe
that the user can make with some or all of them.

You may include a few additional ingredients if necessary.

Give the recipe:
- A clear title
- An ingredients list
- Step-by-step cooking instructions

Format your response in Markdown.
`;

app.post("/api/recipe/claude", async (req, res) => {
  try {
    const { ingredients } = req.body;

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({
        error: "Please provide at least one ingredient.",
      });
    }

    const message = await anthropic.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `I have these ingredients: ${ingredients.join(", ")}. Please suggest a recipe.`,
        },
      ],
    });

    const recipe = message.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    res.json({ recipe });
  } catch (error) {
    console.error("Claude API error:", error);

    res.status(500).json({
      error: "Failed to generate a recipe with Claude.",
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log("Server is running at http://localhost:3001");
});
