import Picture from './Picture'
import { useEffect, useState } from "react";
import { Link } from "react-router";
import Recipes from "./Recipes";
import Button from "./Button";
import { api } from "../api";
import { useAuth } from "../context/useAuth";
import { useKitchen } from "../context/useKitchen";
import { useToast } from "../context/useToast";
import { expiryLabel, expiryTone } from "../match";

function Suggestions({ group }) {
  const [expanded, setExpanded] = useState(false);
  const { id, title, items } = group;
  const remaining = items.length - 4;

  return (
    <>
      <Recipes
        embedded
        title={title}
        recipes={expanded ? items : items.slice(0, 4)}
        subtitle={id === "almost" ? "Missing just one or two ingredients." : undefined}
      />
      {remaining > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mx-auto mt-4 block cursor-pointer rounded-xl px-4 py-2 font-semibold text-toast-dark hover:bg-white"
        >
          {expanded ? "Show fewer" : `Show ${remaining} more`}
        </button>
      )}
    </>
  );
}

function ExpiringBanner({ items }) {
  const [expanded, setExpanded] = useState(false);
  const preview = 4;

  return (
    <section
      aria-labelledby="expiring-title"
      className="mt-5 flex flex-col gap-3 rounded-2xl border border-graham bg-graham/40 p-4 sm:flex-row sm:items-start sm:gap-5 sm:px-5"
    >
      <h2 id="expiring-title" className="flex shrink-0 items-center gap-2 font-title text-xl font-bold">
        <Picture name="warning" className="size-5" />
        Expiring Soon ({items.length})
      </h2>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <ul id="expiring-items" className="flex flex-wrap gap-2 text-sm">
          {(expanded ? items : items.slice(0, preview)).map((item) => (
            <li key={item._id} className="rounded-lg bg-white px-3 py-1.5">
              <span className="font-semibold capitalize">{item.name}</span>
              {!item.mine && <span className="text-muted"> ({item.ownerName})</span>}
              <span className="text-muted"> · {expiryLabel(item.expiresOn)}</span>
            </li>
          ))}
        </ul>
        {items.length > preview && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="expiring-items"
            onClick={() => setExpanded(!expanded)}
            className="cursor-pointer px-2 py-1 text-sm font-semibold underline underline-offset-4"
          >
            {expanded ? "Show fewer" : `Show ${items.length - preview} more`}
          </button>
        )}
      </div>
    </section>
  );
}

// The logged-in home screen: what's in the shared fridge and what you can cook from it
const Dashboard = () => {
  const { user } = useAuth();
  const { pantry, household, claimPantryItem, error: kitchenError } = useKitchen();
  const showToast = useToast();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [selection, setSelection] = useState(null);
  const [forEveryone, setForEveryone] = useState(false);

  // Re-rank whenever the fridge changes (items added, taken, cooked or bought)
  useEffect(() => {
    if (pantry === null) return;
    let ignore = false;
    api("/recipes/for-me")
      .then((result) => {
        if (!ignore) {
          setData(result);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });
    return () => {
      ignore = true;
    };
  }, [pantry]);

  const take = async (item) => {
    try {
      await claimPantryItem(item._id);
      showToast(`${item.name} is yours now. Thanks, ${item.ownerName}!`);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const firstName = user.name.split(" ")[0];
  // Never suggest meals the user can't eat; optionally only ones the whole house can eat
  const suitable = (data?.recipes ?? []).filter(
    (r) => r.myProblems.length === 0 && (!forEveryone || r.house.everyone),
  );
  const hiddenForMe = (data?.recipes ?? []).filter(
    (r) => r.myProblems.length > 0,
  ).length;
  const ready = suitable.filter((r) => r.missing.length === 0);
  const almost = suitable.filter(
    (r) => r.missing.length > 0 && r.missing.length <= 2,
  );
  const stats = data?.stats ??
    user.stats ?? { mealsCooked: 0, itemsUsed: 0, itemsSaved: 0 };
  const roommates = (household?.members.length ?? 1) - 1;

  const groups = [
    { id: "ready", title: "Ready to cook", items: ready },
    { id: "almost", title: "Almost there", items: almost },
  ];
  const current = groups.find((group) => group.id === selection && group.items.length)
    ?? groups.find((group) => group.items.length);

  return (
    <main className="page-shell mt-7 sm:mt-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/household" className="text-sm font-semibold text-toast-dark hover:underline">
            <Picture name="house" />{household?.name ?? "Your kitchen"}
          </Link>
          <h1 className="mt-2 font-title text-[clamp(2rem,4vw,3.25rem)] leading-tight font-bold tracking-tight">
            Hi {firstName}, what's for dinner?
          </h1>
        </div>
        <Link to="/recipes" className="rounded-xl bg-toast-dark px-5 py-3 font-semibold text-white hover:bg-chocolate">
          Browse all recipes &rarr;
        </Link>
      </header>

      {data?.expiring.length > 0 && <ExpiringBanner items={data.expiring} />}

      {(error || kitchenError) && <p role="alert" className="mt-6 text-berry">{error || kitchenError}</p>}
      {!error && !kitchenError && !data && pantry?.length !== 0 && (
        <p role="status" className="mt-6 text-muted">Checking the pantry...</p>
      )}

      {pantry?.length > 0 && (
        <div className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-y border-line py-3 text-sm">
          <Link to="/pantry" className="font-semibold hover:text-toast-dark hover:underline">
            <Picture name="pantry" />Open pantry
            {data && <span className="font-normal text-muted"> ({data.usableCount} available)</span>}
          </Link>
          {data?.freeFromOthers.length > 0 && (
            <details className="open:basis-full">
              <summary className="w-fit cursor-pointer font-semibold text-leaf">
                Free to take ({data.freeFromOthers.length})
              </summary>
              <ul className="divide-y divide-line">
                {data.freeFromOthers.map((item) => (
                  <li
                    key={item._id}
                    className="flex flex-wrap items-center gap-3 py-3"
                  >
                    <div className="min-w-28 flex-1">
                      <p className="text-lg font-bold capitalize">
                        {item.leftover && <Picture name="dinner" />}
                        {item.name}
                      </p>
                      <p className="text-sm">
                        from {item.ownerName}
                        {item.warnings.length > 0 && (
                          <strong className="ml-1 text-berry">
                            <Picture name="warning" />{item.warnings.join(", ")}
                          </strong>
                        )}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${expiryTone(item.expiresOn)}`}
                    >
                      {expiryLabel(item.expiresOn)}
                    </span>
                    <Button variant="accent" onClick={() => take(item)}>
                      Take
                    </Button>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}

      {pantry?.length === 0 && (
        <div className="mt-8 rounded-3xl bg-white px-8 py-12 text-center shadow-md">
          <Picture name="pantry" className="mx-auto size-14" />
          <h2 className="mt-4 font-title text-3xl font-bold">
            The pantry is empty
          </h2>
          <p className="mx-auto mt-3 max-w-md text-lg">
            Add what you have and we'll show you meals you can make without
            going to the shop.
          </p>
          <Link
            to="/pantry"
            className="mt-6 inline-block rounded-full bg-toast-dark px-6 py-3 font-bold text-white hover:bg-chocolate"
          >
            Add food
          </Link>
        </div>
      )}

      {pantry?.length > 0 && data && (
        <section className="mt-7" aria-label="Pantry recipes">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {current && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Recipe matches">
                {groups.map(({ id, title, items }) => (
                  <button key={id} type="button" aria-pressed={current.id === id}
                    disabled={!items.length} onClick={() => setSelection(id)}
                    className="cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-darker-graham disabled:cursor-default disabled:opacity-60 aria-pressed:bg-chocolate aria-pressed:text-cream">
                    {title} ({items.length})
                  </button>
                ))}
              </div>
            )}
            {(data.hasDiets || roommates > 0) && (
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <label className="flex cursor-pointer items-center gap-2 font-semibold">
                  <input type="checkbox" checked={forEveryone} onChange={(e) => setForEveryone(e.target.checked)}
                    className="size-5 accent-leaf" />
                  Cook for everyone
                </label>
                <Link to="/household?tab=diets" className="text-toast-dark underline underline-offset-4">
                  Diets & allergies
                </Link>
              </div>
            )}
          </div>
          {hiddenForMe > 0 && (
            <p className="mt-2 text-sm text-muted">{hiddenForMe} {hiddenForMe === 1 ? "recipe" : "recipes"} hidden because of your diet.</p>
          )}
          {current ? (
            <Suggestions key={current.id} group={current} />
          ) : (
            <p role="status" className="mt-5 rounded-xl bg-white p-5">
              No matches yet. Try adding more ingredients to your pantry.
            </p>
          )}
        </section>
      )}

      {household && (
        <section className="mt-9 border-t border-line pt-5" aria-label="Campfire updates">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-title text-2xl font-semibold">{household.name}</h2>
            <Link to="/household" className="text-sm font-semibold text-toast-dark hover:underline">
              {roommates ? "View Campfire" : "Invite roommates"} &rarr;
            </Link>
          </div>
          {!roommates && <p className="mt-2">Invite code <strong className="font-mono">{household.inviteCode}</strong></p>}
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li><strong>{stats.itemsSaved}</strong> items saved by you</li>
            <li><strong>{stats.mealsCooked}</strong> meals cooked by you</li>
            <li><strong>{household.totals.saved}</strong> items saved by the house</li>
          </ul>
          {household.activity.length > 0 && (
            <details className="mt-4 text-sm">
              <summary className="w-fit cursor-pointer font-semibold">Recent activity</summary>
              <ul className="mt-2 divide-y divide-line">
                {household.activity.slice(0, 4).map((entry, index) => (
                  <li key={index} className="py-2">{entry.text}</li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}
    </main>
  );
};

export default Dashboard;
