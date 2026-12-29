import { Spinner } from "@/components/ui/spinner";

export default function IngredientsList(props) {
  return (
    props.ingredients.length > 0 && (
      <section>
        <h2 className="my-4 text-xl leading-normal font-bold sm:my-[0.83em] sm:text-2xl">
          Ingredients on hand:
        </h2>
        <ul className="mt-4 mb-8 list-disc pl-6 sm:mb-12 sm:pl-10" aria-live="polite">
          {props.ingredientsListItems}
        </ul>
        {props.ingredients.length > 3 && (
          <div className="flex flex-col gap-3 rounded-lg bg-[#f0efeb] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7 sm:py-[10px]">
            <div>
              <h3 className="my-0 text-lg leading-6 font-medium">
                Ready for a recipe?
              </h3>
              <p className="mt-1 mb-0 text-sm leading-5 text-[#6b7280] sm:mt-2">
                Generate a recipe from your list of ingredients.
              </p>
            </div>
            <button
              disabled={props.isLoading}
              className="flex min-h-10 w-full shrink-0 cursor-pointer items-center justify-center rounded-[6px] border-0 bg-[#00a71f] px-[17px] py-[9px] font-[Inter,sans-serif] text-sm text-[#ffffff] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              onClick={props.getRecipe}
            >
              {props.isLoading ? (
                <div className="flex items-center gap-2">
                  <Spinner data-icon="inline-start" />
                  Getting recipe...
                </div>
              ) : (
                "Get Recipe"
              )}
            </button>
          </div>
        )}
      </section>
    )
  );
}
