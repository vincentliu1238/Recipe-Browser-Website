import Loading from './Loading'
import Picture from './Picture'
import { useState } from 'react'
import { Link } from 'react-router'
import Navbar from './Navbar'
import Button from './Button'
import PageHeader from './PageHeader'
import { useKitchen } from '../context/useKitchen'
import { useToast } from '../context/useToast'
import { canUse, EXPIRING_DAYS, expiryLabel, expiryTone, isExpiring, normalize, toDateInput, todayKey } from '../match'

// One-tap buttons for things most kitchens have
const QUICK_ADD = ['eggs', 'milk', 'bread', 'rice', 'pasta', 'onion', 'garlic', 'potatoes', 'tomatoes', 'cheese', 'butter', 'chicken breast']

const TABS = [
  ['all', 'Everything'],
  ['mine', 'Mine'],
  ['free', 'Free to take'],
  ['others', "Roommates'"],
]

const inputClass =
  'min-w-0 rounded-full border-2 border-darker-graham bg-white px-4 py-2'

const PantryRow = ({ item, compact, onRemove, onChange, onClaim }) => {
  const [expanded, setExpanded] = useState(false)
  const controlsId = `pantry-actions-${item._id}`

  return (
    <li className={compact ? 'px-4 py-2.5' : 'rounded-2xl border border-line bg-white p-4 shadow-sm'}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex-1 basis-28">
          <span className={`font-bold capitalize ${compact ? '' : 'text-lg'}`}>
            {item.leftover && <Picture name="dinner" />}
            {item.name}
          </span>
          {compact && item.mine && item.shared && (
            <p className="text-sm font-medium text-leaf">Free for anyone</p>
          )}
          {compact && !item.mine && (
            <p className="text-sm text-muted">
              {item.shared ? (
                <>{item.ownerName} · <span className="font-medium text-leaf">Free to take</span></>
              ) : (
                <>Ask {item.ownerName} first</>
              )}
            </p>
          )}
        </div>
        {(!compact || item.expiresOn) && (
          <span className={`rounded-full py-1 text-sm ${compact ? 'px-2 font-semibold' : 'px-3 font-bold'} ${expiryTone(item.expiresOn)}`}>
            {expiryLabel(item.expiresOn)}
          </span>
        )}
        {compact && item.mine && (
          <button
            type="button"
            className="flex cursor-pointer items-center gap-1 rounded-lg px-2 py-2 text-sm font-semibold text-toast-dark hover:bg-cream"
            aria-expanded={expanded}
            aria-controls={controlsId}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Close' : 'Manage'} <span className="sr-only">{item.name}</span>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" className={expanded ? 'rotate-180' : ''}>
              <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        )}
        {compact && !item.mine && item.shared && (
          <Button variant="outline" onClick={() => onClaim(item)} aria-label={`Take ${item.name} from ${item.ownerName}`}>
            Take it
          </Button>
        )}
      </div>

      {item.warnings?.length > 0 && (
        <p className="mt-2 rounded-lg bg-berry/10 px-3 py-2 text-sm font-bold text-berry">
          <Picture name="warning" />{item.warnings.join(', ')}
        </p>
      )}

      {item.mine && (
        <div id={controlsId} hidden={compact && !expanded} className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold">
            <input
              type="checkbox"
              aria-label={`Free for anyone: ${item.name}`}
              checked={item.shared}
              onChange={(e) => onChange(item, { shared: e.target.checked })}
              className="h-5 w-5 accent-leaf"
            />
            Free for anyone
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="font-bold">Use by</span>
            <span className="sr-only">for {item.name}</span>
            <input
              type="date"
              value={toDateInput(item.expiresOn)}
              onChange={(e) => onChange(item, { expiresOn: e.target.value })}
              className="rounded-full border-2 border-darker-graham px-3 py-1"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" onClick={() => onRemove(item, 'used')} aria-label={`Used up ${item.name}`}>
              Used it
            </Button>
            <Button variant="outline" onClick={() => onRemove(item, 'wasted')} aria-label={`Threw out ${item.name}`}>
              Threw out
            </Button>
            <button
              type="button"
              onClick={() => onRemove(item)}
              aria-label={`Remove ${item.name} (added by mistake)`}
              title="Added by mistake"
              className="size-9 cursor-pointer rounded-full text-2xl leading-none text-muted hover:bg-berry/10 hover:text-berry"
            >
              ×
            </button>
          </div>
        </div>
      )}
      {!compact && !item.mine && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3 text-sm">
          {item.shared ? (
            <>
              <span>From <strong>{item.ownerName}</strong> · <span className="font-semibold text-leaf">Free to take</span></span>
              <Button variant="accent" onClick={() => onClaim(item)} aria-label={`Take ${item.name} from ${item.ownerName}`}>
                Take it
              </Button>
            </>
          ) : (
            <span className="text-muted"><Picture name="lock" />Ask <strong>{item.ownerName}</strong> first</span>
          )}
        </div>
      )}
    </li>
  )
}

const Section = ({ title, items, handlers, compact }) =>
  items.length > 0 && (
    <section className="mt-5">
      <h3 className="mb-2 flex items-center gap-3 text-xs font-bold tracking-widest text-muted uppercase">
        {title}
        <span className="h-px flex-1 bg-line" />
      </h3>
      <ul className={compact ? 'divide-y divide-line rounded-2xl border border-line bg-white' : 'flex flex-col gap-3'}>
        {items.map((item) => (
          <PantryRow key={item._id} item={item} compact={compact} {...handlers} />
        ))}
      </ul>
    </section>
  )

function PantryShelf({ mine, items, handlers, compact, freeOnly = false }) {
  const expiring = items.filter(isExpiring)
  const fresh = items.filter((item) => item.expiresOn && !isExpiring(item))
  const undated = items.filter((item) => !item.expiresOn)
  const heading = mine ? 'my-food' : 'roommate-food'

  return (
    <section aria-labelledby={heading} className="min-w-0">
      <div className={`flex items-center gap-3 rounded-2xl p-4 ${mine ? 'bg-graham/45' : 'bg-leaf/10'}`}>
        <Picture name={mine ? 'pantry' : 'house'} className="size-9 shrink-0" />
        <h2 id={heading} className="font-title text-2xl font-bold">{mine ? 'Your food' : 'Roommates’ food'}</h2>
        <span className="ml-auto rounded-full bg-white px-3 py-1 text-sm font-bold">
          {items.length}<span className="sr-only"> items</span>
        </span>
      </div>
      {items.length === 0 && (
        <p className="mt-4 rounded-2xl border border-dashed border-darker-graham p-6 text-center text-muted">
          {mine ? 'Use “Add your food” to start your shelf.' : freeOnly
            ? 'No roommates have marked food as free to take.'
            : 'Food your roommates add will appear here.'}
        </p>
      )}
      <Section title="Expiring Soon" items={expiring} handlers={handlers} compact={compact} />
      <Section title="Fresh" items={fresh} handlers={handlers} compact={compact} />
      <Section title="Cupboard staples" items={undated} handlers={handlers} compact={compact} />
    </section>
  )
}

function Pantry() {
  const { pantry, household, error, addPantryItems, removePantryItem, updatePantryItem, claimPantryItem } = useKitchen()
  const showToast = useToast()
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [shared, setShared] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [tab, setTab] = useState('all')
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)

  const add = async (items, message) => {
    setBusy(true)
    setFormError('')
    try {
      await addPantryItems(items)
      showToast(message)
      return true
    } catch (err) {
      setFormError(err.message)
      return false
    } finally {
      setBusy(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const clean = name.trim()
    if (!clean) {
      setFormError('Type what you want to add, for example "eggs".')
      return
    }
    const message = shared ? `Added ${clean} — your roommates can use it.` : `Added ${clean} to your shelf.`
    if (await add([{ name: clean, expiresOn: date, shared }], message)) {
      setName('')
      setDate('')
      setShared(false)
    }
  }

  // Wraps an action so failures show as a red message
  const attempt = (action, success) => async (item, ...args) => {
    try {
      await action(item, ...args)
      const message = success?.(item, ...args)
      if (message) showToast(message)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handlers = {
    onRemove: attempt(
      (item, reason) => removePantryItem(item._id, reason),
      (item, reason) =>
        reason === 'used'
          ? `Nice, ${item.name} got used. That counts towards the house total.`
          : reason === 'wasted'
            ? `Logged ${item.name} as thrown out. It'll show in the waste report.`
            : `Removed ${item.name}.`,
    ),
    onChange: attempt(
      (item, changes) => updatePantryItem(item._id, changes),
      (item, changes) =>
        'shared' in changes
          ? changes.shared
            ? `${item.name} is now free for your roommates.`
            : `${item.name} is just yours again.`
          : null,
    ),
    onClaim: attempt((item) => claimPantryItem(item._id), (item) => `${item.name} is yours now. Thanks, ${item.ownerName}!`),
  }

  const all = pantry ?? []
  const myFood = all.filter((item) => item.mine)
  const roommatesFood = all.filter((item) => !item.mine && (tab !== 'free' || item.shared))
  const mineNames = new Set(myFood.map((item) => normalize(item.name)))
  const suggestions = QUICK_ADD.filter((item) => !mineNames.has(normalize(item)))

  const usableSoon = all.filter((item) => canUse(item) && isExpiring(item))

  return (
    <div className="pb-24">
      <Navbar />
      <PageHeader
        icon="pantry"
        title="Shared Pantry"
        subtitle={`See what’s in ${household?.name ?? 'your kitchen'}. Mark items “Free for anyone” to share them with your roommates.`}
      />

      <main className="page-shell">
        {usableSoon.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-toast-dark p-5 text-white">
            <div>
              <p className="text-lg font-bold">
                {usableSoon.length} {usableSoon.length === 1 ? 'item is' : 'items are'} expiring soon
              </p>
              <p className="text-sm">Includes items already expired or expiring within {EXPIRING_DAYS} days.</p>
            </div>
            <Link to="/" className="rounded-full bg-white px-5 py-2 font-bold text-chocolate hover:bg-graham">
              See recipes that use these items
            </Link>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Show">
            {TABS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                aria-pressed={tab === key}
                className={`cursor-pointer rounded-full border-2 border-chocolate px-3 py-2 text-sm font-bold sm:px-4 ${
                  tab === key ? 'bg-chocolate text-cream' : 'bg-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={showAdd}
            aria-controls="add-food"
            onClick={() => setShowAdd((open) => !open)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-toast-dark px-5 py-2 text-sm font-bold text-white hover:bg-chocolate sm:ml-auto"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 9h12" />
              {!showAdd && <path d="M9 3v12" />}
            </svg>
            Add your food
          </button>
        </div>

        <div id="add-food" hidden={!showAdd} className="mt-3 rounded-2xl border border-line bg-white shadow-sm">
          <form onSubmit={handleSubmit} className="p-4 sm:p-6" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <label className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-bold">Ingredient</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. spinach"
                  maxLength={80}
                  className={inputClass}
                  aria-invalid={Boolean(formError)}
                  aria-describedby={formError ? 'pantry-error' : undefined}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-bold">
                  Use-by date <span className="font-normal">(optional)</span>
                </span>
                <input type="date" value={date} min={todayKey()} onChange={(e) => setDate(e.target.value)} className={inputClass} />
              </label>
              <Button type="submit" variant="accent" disabled={busy}>
                {busy ? 'Adding...' : 'Add'}
              </Button>
            </div>
            <label className="mt-3 flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={shared} onChange={(e) => setShared(e.target.checked)} className="h-5 w-5 accent-leaf" />
              Free for anyone in the house
            </label>
            {formError && (
              <p id="pantry-error" role="alert" className="mt-3 font-bold text-berry">
                {formError}
              </p>
            )}

            {suggestions.length > 0 && (
              <div className="mt-5">
                <p className="font-bold">Quick add to your shelf</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {suggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      disabled={busy}
                      onClick={() => add([{ name: item }], `Added ${item} to your shelf.`)}
                      className="cursor-pointer rounded-full border-2 border-chocolate bg-cream px-3 py-1 capitalize hover:bg-graham disabled:opacity-60"
                    >
                      + {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>

        {error && <p className="mt-8 text-center text-lg">{error}</p>}
        {!error && pantry === null && <Loading label="Opening the pantry..." />}

        {pantry?.length === 0 && (
          <div className="mt-8 rounded-3xl bg-white px-8 py-12 text-center shadow-md">
            <Picture name="pantry" className="mx-auto size-14" />
            <h2 className="mt-4 font-title text-3xl font-bold">The pantry is empty</h2>
            <p className="mx-auto mt-3 max-w-md text-lg">
              Open <strong>Add your food</strong> above to enter an ingredient or use quick add. Living with others?{' '}
              <Link to="/household" className="font-bold underline">
                Invite your roommates
              </Link>{' '}
              so their food shows up too.
            </p>
          </div>
        )}

        {all.length > 0 && (
          <div className={`mt-6 grid grid-cols-1 gap-8 ${tab === 'all' ? 'lg:grid-cols-2' : ''}`}>
            {(tab === 'all' || tab === 'mine') && (
              <PantryShelf mine items={myFood} handlers={handlers} compact={tab === 'all'} />
            )}
            {tab !== 'mine' && (
              <PantryShelf items={roommatesFood} handlers={handlers} compact={tab === 'all'} freeOnly={tab === 'free'} />
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default Pantry
