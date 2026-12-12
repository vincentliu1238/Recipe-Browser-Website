import Loading from './Loading'
import Navbar from './Navbar'
import Landing from './Landing'
import Dashboard from './Dashboard'
import { useAuth } from '../context/useAuth'

// Logged-in users get their household dashboard; everyone else sees what the app is for.
// Searching every recipe lives on its own page (/recipes).
function Home() {
  const { user, loading } = useAuth()

  return (
    <div className="pb-16">
      <Navbar />

      {loading ? <Loading label="Loading..." /> : user ? <Dashboard /> : <Landing />}
    </div>
  )
}

export default Home