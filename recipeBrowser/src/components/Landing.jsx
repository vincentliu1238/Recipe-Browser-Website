import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/useAuth'
import { useToast } from '../context/useToast'

const steps = [
  ['/pantry.png', 'Share a pantry', 'Invite roommates, see who owns what, and mark food anyone can use.'],
  ['/cooking.png', 'Cook what you have', 'Find meals that use your ingredients before they expire.'],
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
      showToast("You're Alex in Camp 1, living with Maya and Jordan. Have a look around!")
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page-shell max-w-6xl">
      <section className="mt-5 grid items-center gap-7 rounded-3xl border border-line bg-linear-to-br from-white to-graham/40 p-4 shadow-md sm:mt-8 sm:p-6 md:grid-cols-2 lg:gap-12 lg:p-8">
        <div className="pt-4 text-center md:pt-0 md:text-left lg:pl-5">
          <h1 className="font-title text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] font-semibold tracking-tight">
            S'mores<br />
            <em className="text-toast-dark">Cook together.</em>
          </h1>
          <p className="mt-4 text-lg text-muted">
            A taste for every occasion.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-center md:justify-start">
            <Link to="/recipes" className="rounded-xl bg-toast-dark px-5 py-3 font-semibold text-white hover:bg-chocolate max-[440px]:w-full">
              Browse Recipes <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              onClick={tryDemo}
              disabled={busy}
              className="cursor-pointer rounded-xl border border-darker-graham px-5 py-3 font-semibold hover:bg-white disabled:opacity-60 max-[440px]:w-full"
            >
              {busy ? 'Opening Demo…' : 'Try The Demo'}
            </button>
          </div>
          <Link to="/signup" className="mt-5 inline-block text-sm font-semibold text-toast-dark underline underline-offset-4">
            Create a shared pantry
          </Link>
        </div>
        <img
          src="/S'mores.png"
          alt=""
          className="h-[clamp(12rem,48vw,20rem)] w-full rounded-3xl object-cover md:h-auto md:aspect-[5/4]"
        />
      </section>

      <section className="pt-8" aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="mb-6 text-center font-title text-2xl font-semibold tracking-tight">How S’mores Works</h2>
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {steps.map(([image, title, text]) => (
            <li key={title} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm md:flex-col md:items-center md:text-center">
              <img src={image} alt="" className="size-12 shrink-0 object-contain" />
              <div>
                <h3 className="font-title text-xl font-bold">{title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default Landing
