import ReactMarkdown from "react-markdown";

export default function ClaudeRecipe({ recipe }) {
  if (!recipe) return null;

  return (
    <section className="prose prose-slate prose-sm mt-8 w-full max-w-none break-words sm:prose-base lg:prose-lg">
      <ReactMarkdown>{recipe}</ReactMarkdown>
    </section>
  );
}
