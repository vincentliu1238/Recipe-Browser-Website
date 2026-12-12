import { useState } from 'react'
import { allergyLabel, allergyOptions, capitalize, dietTags } from '../Filters'
import { useAuth } from '../context/useAuth'
import { useToast } from '../context/useToast'
import Button from './Button'

const groups = [
  { key: 'tags', label: 'Diet', options: dietTags, format: capitalize },
  { key: 'allergies', label: 'Allergies', options: allergyOptions, format: allergyLabel },
]

export default function DietPanel({ members }) {
  const roommates = members.filter((member) => !member.me)

  return (
    <>
      <MyPreferences />
      <section className="mt-8" aria-labelledby="roommate-preferences">
        <h2 id="roommate-preferences" className="font-title text-2xl font-semibold">
          Roommates’ diets & allergies
        </h2>
        {roommates.length === 0 ? (
          <p className="mt-2 text-muted">Roommates’ preferences will appear here when they join your Campfire.</p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {roommates.map(({ _id, name, diet }) => (
              <li key={_id} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-title text-xl font-semibold">{name}</h3>
                <dl className="mt-3 space-y-3 text-sm">
                  {groups.map(({ key, label, format }) => (
                    <div key={key} className="flex flex-wrap items-baseline gap-2">
                      <dt className="w-16 font-semibold">{label}</dt>
                      <dd className="flex flex-1 basis-32 flex-wrap gap-1.5">
                        {diet?.[key]?.length ? diet[key].map((value) => (
                          <span
                            key={value}
                            className={`rounded-lg px-2 py-1 font-medium ${key === 'allergies' ? 'bg-berry/10 text-berry' : 'bg-leaf/10 text-leaf'}`}
                          >
                            {format(value)}
                          </span>
                        )) : <span className="text-muted">None listed</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

function MyPreferences() {
  const { user, saveDiet } = useAuth()
  const showToast = useToast()
  const [diet, setDiet] = useState(() => user.diet ?? { tags: [], allergies: [] })
  const [saving, setSaving] = useState(false)

  const save = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      await saveDiet(diet)
      showToast('Diet and allergies saved.')
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={save} className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h2 className="font-title text-2xl font-semibold">Your diet & allergies</h2>
      <p className="mt-2 text-sm text-muted">Everyone in your Campfire can see your saved preferences.</p>
      <p className="mt-2 text-sm text-muted">Check ingredient labels for allergens before cooking.</p>
      {groups.map(({ key, label, options, format }) => (
        <fieldset key={key} disabled={saving} className="mt-5">
          <legend className="mb-2 font-semibold">{label}</legend>
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
                <input
                  type="checkbox"
                  checked={diet[key].includes(option)}
                  onChange={(event) => {
                    const checked = event.target.checked
                    setDiet((current) => ({
                      ...current,
                      [key]: checked ? [...current[key], option] : current[key].filter((value) => value !== option),
                    }))
                  }}
                  className="accent-toast-dark"
                />
                {format(option)}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <Button type="submit" variant="accent" className="mt-5" disabled={saving}>
        {saving ? 'Saving…' : 'Save preferences'}
      </Button>
    </form>
  )
}
