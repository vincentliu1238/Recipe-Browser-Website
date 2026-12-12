import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from '../context/useAuth'
import { useKitchen } from '../context/useKitchen'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 ${isActive ? 'bg-graham font-semibold text-chocolate hover:bg-toast' : 'hover:bg-white/10'}`

const menuLinkClass = ({ isActive }) =>
  `flex items-center rounded-xl px-3 py-3 text-lg ${isActive ? 'bg-graham font-semibold text-chocolate hover:bg-toast' : 'hover:bg-white/10'}`

const PAGES = [
  { to: '/', label: 'Home', end: true },
  { to: '/recipes', label: 'Recipes' },
  { to: '/pantry', label: 'Pantry' },
  { to: '/shopping', label: 'Shopping', badge: true },
  { to: '/household', label: 'Campfire' },
  { to: '/bookmarks', label: 'Saved' },
  { to: '/posts', label: 'My Recipes' },
]

const Navbar = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { shopping } = useKitchen()
  const [open, setOpen] = useState(false)

  const toBuy = shopping?.filter((item) => !item.checked).length ?? 0
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  //calls logout and return user to the Home page
  const handleLogout = () => {
    close()
    logout()
    navigate('/')
  }

  const links = (className) =>
    (user ? PAGES : PAGES.slice(0, 2)).map((page) => (
      <NavLink key={page.to} to={page.to} end={page.end} className={className} onClick={close}>
        {page.label}
        {page.badge && toBuy > 0 && (
          <span className="ml-1 rounded-full bg-graham px-2 text-sm font-bold text-chocolate">
            {toBuy}
            <span className="sr-only"> items to buy</span>
          </span>
        )}
      </NavLink>
    ))

  const logoutButton = (
    <button
      type="button"
      onClick={handleLogout}
      className="cursor-pointer rounded-lg border border-graham/50 px-4 py-2 font-semibold hover:bg-white/10"
    >
      Log out
    </button>
  )

  const signupLinks = (
    <>
      <Link to="/login" className="px-2 py-2 font-medium hover:text-toast" onClick={close}>
        Log in
      </Link>
      <Link
        to="/signup"
        onClick={close}
        className="rounded-lg bg-graham px-4 py-2 font-semibold text-chocolate hover:bg-toast"
      >
        Sign up
      </Link>
    </>
  )

  return (
    <nav className="bg-chocolate text-cream" aria-label="Main">
      <div className="page-shell flex min-h-16 items-center gap-2 sm:min-h-18 sm:gap-4">
        <Link to="/" className="mr-auto flex shrink-0 items-center gap-2 font-title text-2xl font-semibold tracking-tight sm:text-3xl" onClick={close}>
          <img src="/smores.svg" alt="" className="size-8 sm:size-10" />
          S'mores
        </Link>

        {/* Wide screens: everything in one row */}
        <div className={`hidden items-center gap-1 whitespace-nowrap text-sm ${user ? 'xl:flex' : 'sm:flex'}`}>
          {links(linkClass)}
          {user ? (
            <>
              <div className="ml-3">{logoutButton}</div>
            </>
          ) : (
            signupLinks
          )}
        </div>

        {/* Phones and tablets: a menu button */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="phone-menu"
          className={`flex cursor-pointer items-center gap-2 rounded-lg border border-graham/50 px-3 py-2 text-sm font-semibold ${user ? 'xl:hidden' : 'sm:hidden'}`}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? (
              <path d="M3 3 L15 15 M15 3 L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M2 4 H16 M2 9 H16 M2 14 H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
          Menu
          {!open && toBuy > 0 && (
            <span className="rounded-full bg-graham px-2 text-sm text-chocolate">
              {toBuy}
              <span className="sr-only"> items to buy</span>
            </span>
          )}
        </button>
      </div>

      {open && (
        <div id="phone-menu" className={`border-t border-graham/50 px-4 pt-2 pb-4 ${user ? 'xl:hidden' : 'sm:hidden'}`}>
          <div className="grid grid-cols-1 gap-1 min-[480px]:grid-cols-2 md:grid-cols-3">{links(menuLinkClass)}</div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-graham/50 px-3 pt-4">
            {user ? (
              <>
                <span>Signed in as {user.name.split(' ')[0]}</span>
                {logoutButton}
              </>
            ) : (
              signupLinks
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
