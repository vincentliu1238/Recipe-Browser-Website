import { useRef, useState } from "react";
import Button from './Button'
import Filter from "./Filter";
import { allergyLabel, allergyOptions, capitalize, defaultFilters, dietTags } from '../Filters'
import { useKitchen } from '../context/useKitchen'

const chip = (active) =>
  `cursor-pointer rounded-full border border-line px-3 py-2 text-sm ${
    active ? 'bg-chocolate text-cream' : 'bg-white'
  }`

// The page owns the filters (so it can fetch recipes). This component just edits them.
const Search = ({ filters, onChange, hasFilters }) => {
  const [text, setText] = useState(filters.q)
  const searchInput = useRef(null)
  const [ingredient, setIngredient] = useState('')
  const { pantry } = useKitchen()

  const update = (patch) => onChange({ ...filters, ...patch })

  const clearSearch = () => {
    setText('')
    if (filters.q) update({ q: '' })
    searchInput.current.focus()
  }

  const handleSearch = (e) => {
    e.preventDefault()
    update({ q: text.trim() })
  }

  const addIngredient = (e) => {
    e.preventDefault()
    const item = ingredient.trim().toLowerCase()
    if (item && !filters.have.includes(item)) update({ have: [...filters.have, item] })
    setIngredient('')
  }

  // Copies everything in the user's pantry into the filter
  const usable = (pantry ?? []).filter((item) => item.mine || item.shared)
  const fillFromPantry = () => update({ have: [...new Set(usable.map((item) => item.name))], almost: true })

  const removeIngredient = (item) => {
    const have = filters.have.filter((i) => i !== item)
    update({ have, almost: have.length > 0 && filters.almost })
  }

  const toggleOption = (key, option) => {
    const values = filters[key]
    update({ [key]: values.includes(option) ? values.filter((v) => v !== option) : [...values, option] })
  }

  const clearAll = () => {
    setText('')
    setIngredient('')
    onChange(defaultFilters)
    searchInput.current.focus()
  }

  const activeCount = filters.have.length + filters.tags.length + filters.exclude.length +
    (filters.maxTime ? 1 : 0)


  return (
    <div className="page-shell mt-6">
      <form
        onSubmit={handleSearch}
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-darker-graham bg-white p-2 shadow-sm focus-within:ring-2 focus-within:ring-graham sm:flex-nowrap"
      >
        <div className="relative min-w-0 flex-1 basis-full sm:basis-0">
          <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            ref={searchInput}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && !e.nativeEvent.isComposing) clearSearch()
            }}
            placeholder="Recipe or ingredient"
            aria-label="Search for recipes"
            className="w-full rounded-lg bg-transparent py-2 pr-10 pl-10"
          />
          {(text || filters.q) && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={clearSearch}
              className="absolute top-1/2 right-1 size-9 -translate-y-1/2 cursor-pointer rounded-full text-xl text-muted hover:bg-cream hover:text-chocolate"
            >
              ×
            </button>
          )}
        </div>

        <Filter value={filters.category} onChange={(category) => update({ category })} />

        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-toast-dark px-5 py-2 text-sm font-semibold text-white hover:bg-chocolate"
        >
          Search
        </button>
      </form>

      <details className="group mt-3 rounded-xl border border-transparent open:border-line open:bg-white">
        <summary className="w-fit cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:bg-white group-open:text-chocolate">
          More filters{activeCount > 0 && ` (${activeCount})`}
        </summary>

        <div className="grid grid-cols-1 gap-5 border-t border-line p-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <p className="font-bold">Ingredients you have</p>
            <form onSubmit={addIngredient} className="flex gap-2">
              <input
                value={ingredient}
                onChange={(e) => setIngredient(e.target.value)}
                placeholder="e.g. eggs"
                aria-label="Add an ingredient you have"
                className="min-w-0 flex-1 rounded-xl border border-darker-graham px-3 py-2"
              />
              <Button type="submit">Add</Button>
            </form>
            {usable.length > 0 && (
              <button
                type="button"
                onClick={fillFromPantry}
                className="cursor-pointer self-start font-bold underline hover:text-toast-dark"
              >
                Fill with what I can use from the pantry ({usable.length})
              </button>
            )}

            {filters.have.length > 0 && (
              <>
                <div className="flex flex-wrap gap-2">
                  {filters.have.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => removeIngredient(item)}
                      aria-label={`Remove ${item}`}
                      className={chip(true)}
                    >
                      {item} ×
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={filters.almost}
                    onChange={(e) => update({ almost: e.target.checked })}
                  />
                  Also show recipes missing up to 2 ingredients
                </label>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-bold">Requirements</p>
            <div className="flex flex-wrap gap-2">
              {dietTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleOption('tags', tag)}
                  aria-pressed={filters.tags.includes(tag)}
                  className={chip(filters.tags.includes(tag))}
                >
                  {capitalize(tag)}
                </button>
              ))}
              {[15, 30].map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  onClick={() => update({ maxTime: filters.maxTime === minutes ? null : minutes })}
                  aria-pressed={filters.maxTime === minutes}
                  className={chip(filters.maxTime === minutes)}
                >
                  {minutes} min or less
                </button>
              ))}
            </div>
          </div>

          <fieldset className="sm:col-span-2">
            <legend className="font-bold">Exclude ingredient matches</legend>
            <p className="mt-1 text-sm text-muted">
              Ingredient names can miss allergens or flag substitutes. Check labels and cross-contact risks before cooking.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {allergyOptions.map((option) => (
                <button key={option} type="button" onClick={() => toggleOption('exclude', option)}
                  aria-pressed={filters.exclude.includes(option)} className={chip(filters.exclude.includes(option))}>
                  {allergyLabel(option)}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </details>
      {hasFilters && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-muted">Showing</span>
          {[
            filters.q && `“${filters.q}”`,
            filters.category !== 'all' && capitalize(filters.category),
            ...filters.tags.map(capitalize),
            ...filters.exclude.map((option) => `Exclude: ${allergyLabel(option)}`),
            filters.maxTime && `Up to ${filters.maxTime} min`,
            filters.have.length > 0 && `${filters.have.length} pantry ${filters.have.length === 1 ? 'item' : 'items'}`,
          ].filter(Boolean).map((label) => (
            <span key={label} className="rounded-lg bg-graham/45 px-3 py-1 font-medium">{label}</span>
          ))}
          <button type="button" onClick={clearAll} className="cursor-pointer px-2 py-2 font-semibold text-toast-dark underline underline-offset-4 hover:text-chocolate">
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Search;
