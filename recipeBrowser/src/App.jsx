import Home from "./components/Home";
import Login from "./components/Login";
import Bookmarks from "./components/Bookmarks";
import Signup from "./components/Signup";
import Posts from "./components/Posts";
import PostRecipe from "./components/PostRecipe";
import RecipeDetail from "./components/RecipeDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import Pantry from "./components/Pantry";
import ShoppingList from "./components/ShoppingList";
import Household from "./components/Household";
import BrowseRecipes from "./components/BrowseRecipes";
import Navbar from "./components/Navbar";

import { Link, Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recipes" element={<BrowseRecipes />} />
      <Route path="/recipes/:id" element={<RecipeDetail />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* These pages need a logged-in user */}

      <Route
        path="/pantry"
        element={
          <ProtectedRoute>
            <Pantry />
          </ProtectedRoute>
        }
      />
      <Route
        path="/shopping"
        element={
          <ProtectedRoute>
            <ShoppingList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/household"
        element={
          <ProtectedRoute>
            <Household />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookmarks"
        element={
          <ProtectedRoute>
            <Bookmarks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/posts"
        element={
          <ProtectedRoute>
            <Posts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/posts/new"
        element={
          <ProtectedRoute>
            <PostRecipe />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={
          <>
            <Navbar />
            <main className="mx-auto max-w-lg px-5 py-16 text-center">
              <img src="/smores.svg" className="mx-auto size-24" alt="" />
              <p className="mt-4 font-bold tracking-widest text-toast-dark">404</p>
              <h1 className="mt-2 font-title text-4xl font-bold">Page not found</h1>
              <p className="mt-3 text-muted">Check the address or find something to cook.</p>
              <Link to="/recipes" className="mt-6 inline-block rounded-xl bg-toast-dark px-5 py-3 font-semibold text-white hover:bg-chocolate">
                Browse recipes
              </Link>
            </main>
          </>
        }
      />
    </Routes>
  );
}

export default App;
