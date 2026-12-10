import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/useAuth'
import { useToast } from '../context/useToast'

const steps = [
  ['/pantry.png', 'Share a pantry', 'Invite roommates, see who owns what, and mark food anyone can use.'],
  ['cooking.png', 'Cook what you have', 'Find meals that use your ingredients before they expire.'],
  ['/shopping.png', 'Shop together', 'Keep one grocery list and claim items before someone buys them twice.'],
]

// What logged-out visitors see first: the problem, who it's for, and how it works
const Landing = () => {
  const { login } = useAuth()
  const showToast = useToast()
  const [busy, setBusy] = useState(false)

  const tryDemo = async () => {
    setBusy(true)
    try {
      await login('demo@smores.test', 'campfire123')
      showToast("You're Alex in Apt 4B, living with Maya and Jordan. Have a look around!")
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <section className="overflow-hidden rounded-3xl border border-line bg-white md:grid md:grid-cols-[1.1fr_1fr]">
        <div className="self-center px-6 py-10 sm:px-10 md:py-16 lg:px-14">
          <h1 className="max-w-lg font-title text-5xl leading-[1.04] font-semibold tracking-tight lg:text-7xl">
            Welcome to S'mores
          </h1>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">
            Share groceries with roommates and find recipes for what’s already in the pantry.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/recipes" className="rounded-xl bg-toast-dark px-5 py-3 font-semibold text-white hover:bg-chocolate">
              Browse recipes <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              onClick={tryDemo}
              disabled={busy}
              className="cursor-pointer rounded-xl border border-line px-5 py-3 font-semibold hover:bg-cream disabled:opacity-60"
            >
              {busy ? 'Opening demo…' : 'Try the demo'}
            </button>
          </div>
          <Link to="/signup" className="mt-5 inline-block text-sm font-semibold text-toast-dark underline underline-offset-4">
            Start a Campfire
          </Link>
        </div>
        <img
          src="/S'mores.png"
          alt=""
          className="h-56 w-full object-cover sm:h-72 md:h-full"
        />
      </section>

      <section className="mt-12 sm:mt-16" aria-labelledby="how-it-works">
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {steps.map(([image, title, text]) => (
            <li key={title} className="rounded-2xl border border-line bg-white p-5">
            
              <img
                src={image}
                alt={title}
                className="mx-auto h-20 w-auto object-cover"
              />

              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-1 leading-relaxed text-muted">{text}</p>
          
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default Landing
