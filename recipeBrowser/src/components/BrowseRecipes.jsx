import Loading from './Loading'
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "./Navbar";
import PageHeader from "./PageHeader";
import Search from "./Search";
import DailyPick from "./DailyPick";
import Recipes from "./Recipes";
import SurpriseButton from "./SurpriseButton";
import { api } from "../api";
import { defaultFilters } from "../Filters";

// Every recipe, with search and filters. Open to everyone, logged in or not.
function BrowseRecipes() {
  const [filters, setFilters] = useState(defaultFilters);
  const [recipes, setRecipes] = useState(null); // Still loading
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Ask the server for recipes whenever the filters change
  useEffect(() => {
    let ignore = false; // skips results that arrive after the filters changed again

    api("/recipes", {
      params: {
        q: filters.q,
        category: filters.category === "all" ? "" : filters.category,
        tags: filters.tags,
        maxTime: filters.maxTime,
        exclude: filters.exclude,
        have: filters.have,
        almost: filters.almost ? "true" : "",
      },
    })
      .then((data) => {
        if (ignore) return;
        setRecipes(data);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });

    return () => {
      ignore = true;
    };
  }, [filters]);

  const changeFilters = (next) => {
    if (next === filters) return;
    setRecipes(null);
    setError("");
    setFilters(next);
  };

  const surprise = () => {
    if (!recipes?.length) return;
    const pick = recipes[Math.floor(Math.random() * recipes.length)];
    navigate(`/recipes/${pick._id}`);
  };

  let message = "";
  if (error) message = error;
  else if (recipes?.length === 0)
    message = "No recipes match those filters. Try removing one.";

  const count = recipes?.length;
  const hasFilters = Boolean(
    filters.q || filters.category !== "all" || filters.tags.length || filters.maxTime ||
    filters.exclude.length || filters.have.length
  );

  return (
    <div className="pb-16">
      <Navbar />
      <main>
        <PageHeader
          title="Recipes"
          subtitle="Find something to cook by name, ingredient, or meal type."
        >
          <SurpriseButton onClick={surprise} disabled={Boolean(error) || !recipes?.length} />
        </PageHeader>

        <Search filters={filters} onChange={changeFilters} hasFilters={hasFilters} />
        <div hidden={hasFilters}>
          <DailyPick />
        </div>
        {!error && recipes === null ? (
          <Loading cards label="Loading recipes…" />
        ) : (
          <Recipes
            id="recipes"
            title={
              count === undefined
                ? "Results"
                : `${count} ${count === 1 ? "recipe" : "recipes"}`
            }
            recipes={error ? [] : recipes ?? []}
            message={message}
          />
        )}
      </main>
    </div>
  );
}

export default BrowseRecipes;
