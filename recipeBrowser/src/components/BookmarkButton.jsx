import { useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";
import Button from "./Button";

const BookmarkButton = ({ recipeId, recipeTitle }) => {
  //authentication and navigation
  const { user, toggleBookmark } = useAuth();
  const navigate = useNavigate();

  //check whether a recipe is bookmarked
  const saved = Boolean(user?.bookmarks.includes(recipeId));
  const handleClick = () =>
    user ? toggleBookmark(recipeId) : navigate("/login");

  const icon = (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill={saved ? 'currentColor' : 'none'}>
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z" />
    </svg>
  );

  if (recipeTitle) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={`Bookmark ${recipeTitle}`}
        title={saved ? "Remove bookmark" : "Bookmark recipe"}
        className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-chocolate shadow-md hover:bg-cream aria-pressed:bg-toast-dark aria-pressed:text-white"
      >
        {icon}
      </button>
    );
  }

  return (
    //display the button
    <Button
      onClick={handleClick}
      variant={saved ? "accent" : "default"}
      className="inline-flex items-center gap-2"
      aria-pressed={saved}
    >
      {icon}
      {saved ? "Bookmarked" : "Bookmark"}
    </Button>
  );
};

export default BookmarkButton;
