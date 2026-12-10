import { useState } from 'react'
import { allergyOptions, capitalize, dietTags } from '../Filters'
import { useAuth } from '../context/useAuth'
import { useToast } from '../context/useToast'
import Button from './Button'

const groups = [
  { key: 'tags', label: 'Diet', options: dietTags },
  { key: 'allergies', label: 'Allergies', options: allergyOptions },
]

export default function DietPanel() {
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
      <h2 className="font-title text-2xl font-semibold">Diet & allergies</h2>
      <p className="mt-2 text-sm text-muted">Check ingredient labels for allergens before cooking.</p>
      {groups.map(({ key, label, options }) => (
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
                {capitalize(option)}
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
