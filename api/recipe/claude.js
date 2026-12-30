
import Anthropic from "@anthropic-ai/sdk";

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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error("Missing API key");
    }

    const { ingredients } = req.body;

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({
        error: "Please provide at least one ingredient.",
      });
    }

    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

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

    return res.status(200).json({ recipe });

  } catch (error) {
    console.error("Claude API error:", error);

    return res.status(500).json({
      error: "Failed to generate a recipe with Claude.",
    });
  }
}
