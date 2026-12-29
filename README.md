# Chef Oluwaseun

Chef Oluwaseun is a responsive recipe suggestion app. Add ingredients you have
on hand and ask Claude to suggest a recipe using some or all of them. Claude
returns a recipe with a title, ingredients, and step-by-step instructions,
which the app renders as Markdown. Claude may also suggest a few additional
ingredients when needed.

## Features

- Add ingredients to a list.
- Generate a recipe after adding at least four ingredients.
- View the generated recipe, including formatted headings and lists.
- Use the responsive interface on mobile, tablet, and desktop screens.

## Requirements

- Node.js and npm
- An Anthropic API key

## Getting started

1. Install the dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file in the project root and add your Anthropic API key:

   ```env
   ANTHROPIC_API_KEY=your_anthropic_api_key
   ```

   Keep this key private and do not commit the `.env` file.

3. Start the Express API server and Vite development server:

   ```sh
   npm start
   ```

4. Open the local URL printed by Vite (typically `http://localhost:5173`).

The API server listens on port `3001`. During development, Vite proxies `/api`
requests to that server. The server requires `ANTHROPIC_API_KEY` when it starts.

## Using the app

1. Enter an ingredient and select **Add ingredient**.
2. Repeat until at least four ingredients are listed.
3. Select **Get Recipe** and wait for Claude's suggestion.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the API server and Vite development server together. |
| `npm run dev` | Starts only the Vite development server. |
| `npm run server` | Starts only the Express API server. |
| `npm run build` | Builds the frontend for production. |
| `npm run preview` | Serves the built frontend locally for preview. |
| `npm run lint` | Runs ESLint. |

The frontend is built with React, Vite, and Tailwind CSS. The Express backend
uses the Anthropic SDK to request recipes; `react-markdown` renders the
response.
