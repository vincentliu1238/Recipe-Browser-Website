import { useState } from "react";
import Button from './Button'
import Filter from "./Filter";
import { capitalize, defaultFilters, dietTags } from '../Filters'
import { useKitchen } from '../context/useKitchen'

const chip = (active) =>
  `cursor-pointer rounded-full border border-line px-3 py-1 text-sm ${
    active ? 'bg-chocolate text-cream' : 'bg-white'
  }`

// The page owns the filters (so it can fetch recipes). This component just edits them.
const Search = ({ filters, onChange }) => {
  const [text, setText] = useState(filters.q)
  const [ingredient, setIngredient] = useState('')
  const { pantry } = useKitchen()

  const update = (patch) => onChange({ ...filters, ...patch })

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

  const removeIngredient = (item) => update({ have: filters.have.filter((i) => i !== item) })

  const toggleTag = (tag) =>
    update({
      tags: filters.tags.includes(tag) ? filters.tags.filter((t) => t !== tag) : [...filters.tags, tag],
    })

  const clearAll = () => {
    setText('')
    setIngredient('')
    onChange(defaultFilters)
  }

  const activeCount = filters.have.length + filters.tags.length + (filters.maxTime ? 1 : 0)


  return (
    <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
      <form
        onSubmit={handleSearch}
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-white p-2 sm:flex-nowrap"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search by recipe or ingredient"
          aria-label="Search for recipes"
          className="min-w-0 flex-1 basis-full bg-transparent rounded-lg px-3 py-2 sm:basis-0"
        />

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

        <div className="grid gap-5 border-t border-line p-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <p className="font-bold">Ingredients you have</p>
            <form onSubmit={addIngredient} className="flex gap-2">
              <input
                value={ingredient}
                onChange={(e) => setIngredient(e.target.value)}
                placeholder="e.g. eggs"
                aria-label="Add an ingredient you have"
                className="min-w-0 flex-1 rounded-xl border border-line px-3 py-2"
              />
              <Button type="submit">Add</Button>
            </form>
            {usable.length > 0 && (
              <button
                type="button"
                onClick={fillFromPantry}
                className="cursor-pointer self-start font-bold underline hover:text-toast"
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
                  onClick={() => toggleTag(tag)}
                  aria-pressed={filters.tags.includes(tag)}
                  className={chip(filters.tags.includes(tag))}
                >
                  {capitalize(tag)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => update({ maxTime: filters.maxTime ? null : 30 })}
                aria-pressed={Boolean(filters.maxTime)}
                className={chip(Boolean(filters.maxTime))}
              >
                30 min or less
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={clearAll}
            className="cursor-pointer self-start font-bold underline hover:text-toast"
          >
            Clear all filters
          </button>
        </div>
      </details>
    </div>
  );
};

export default Search;