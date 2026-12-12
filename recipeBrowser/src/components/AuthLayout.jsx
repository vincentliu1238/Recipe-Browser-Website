import { Link } from 'react-router'


const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-cream">
      <nav className="flex flex-wrap items-center justify-between gap-2 bg-chocolate px-4 py-4 sm:px-9 sm:py-5 text-cream">
        <h1 className="title">S'mores</h1>

        <Link to="/" className="hover:text-toast">
          Back to Home
        </Link>
      </nav>

      <main className="grid min-h-[calc(100svh-5rem)] grid-cols-1 md:grid-cols-2">
        {/* left side */}
        <section className="hidden bg-graham md:block">
          <div className="flex h-full flex-col items-center justify-center p-6 lg:p-12 text-center">
            <h2 className="display mb-4 text-chocolate">A taste for every occasion</h2>

            <p className="text-lg text-chocolate">Discover, share, and save your favorite recipes.</p>

            <img
              src="/S'mores.png"
              alt="Freshly made s'mores with toasted marshmallows and chocolate"
              className="mt-8 w-full max-w-md self-center rounded-2xl shadow-lg"
            />
          </div>
        </section>

        {/* right side */}
        <section className="flex items-center justify-center bg-cream px-4 py-6 sm:p-6 lg:p-9">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 sm:p-8 shadow-lg">
            <h2 className="title mb-2 text-center">{title}</h2>
            <p className="mb-8 text-center">{subtitle}</p>
            {children}
          </div>
        </section>
      </main>
    </div>
  )
}

export default AuthLayout

