import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from '../api'
import { capitalize, categories, dietTags } from '../Filters'

const inputClass =
  "rounded-full border-2 border-darker-graham bg-white px-4 py-3";

function PostRecipe() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState('')
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState("");
  const [category, setCategory] = useState('dinner')
  const [cookTime, setCookTime] = useState("");
  const [ingredients, setIngredients] = useState([
    { amount: "", name: "" },
    { amount: "", name: "" },
  ]);
  const [steps, setSteps] = useState(["", ""]);
  const [tags, setTags] = useState([]);
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (photo) return () => URL.revokeObjectURL(photo.preview);
  }, [photo]);

  const choosePhoto = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = "";
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setPhotoError("Choose a JPG or PNG photo.");
    } else if (file.size > 5 * 1024 * 1024) {
      setPhotoError("Choose a photo no larger than 5 MB.");
    } else {
      setPhotoError("");
      setPhoto({ file, preview: URL.createObjectURL(file) });
    }
  };

  // ingredients
  const updateIngredient = (index, field, value) =>
    setIngredients(
      ingredients.map((item, i) =>
        (i === index ? { ...item, [field]: value } : item)
      ),
    );
  const addIngredient = () =>
    setIngredients([...ingredients, { amount: "", name: "" }]);
  const removeIngredient = (index) =>
    setIngredients(ingredients.filter((_, i) => i !== index));

  // steps
  const updateStep = (index, value) =>
    setSteps(steps.map((s, i) => (i === index ? value : s)));
  const addStep = () => setSteps([...steps, ""]);
  const removeStep = (index) => setSteps(steps.filter((_, i) => i !== index));

  // tags
  const toggleTag = (tag) =>
    setTags(
      tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag]
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('')

    // Blank rows are dropped before sending
    const cleanIngredients = ingredients
      .map((item) => ({ amount: item.amount.trim(), name: item.name.trim() }))
      .filter((item) => item.name)
    const cleanSteps = steps.map((step) => step.trim()).filter(Boolean)

    if (cleanIngredients.length === 0) {
      setError('Add at least one ingredient.')
      return
    }
    if (cleanSteps.length === 0) {
      setError('Add at least one step.')
      return
    }

    setSubmitting(true)
    try {
      const recipe = {
        title: title.trim(),
        description: description.trim(),
        category,
        cookTime: Number(cookTime),
        ingredients: cleanIngredients,
        steps: cleanSteps,
        tags,
      }
      let body = recipe
      if (photo) {
        body = new FormData()
        body.append('recipe', JSON.stringify(recipe))
        body.append('photo', photo.file)
      }
      await api('/recipes', { method: 'POST', body })
      navigate('/posts')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  } 

  const smallButton =
    "cursor-pointer rounded-full bg-graham px-5 py-2 font-bold text-chocolate hover:bg-toast";

  return (
    <div className="min-h-screen bg-cream">
      <nav className="flex flex-wrap items-center justify-between gap-2 bg-chocolate px-4 py-4 sm:px-9 sm:py-5 text-cream">
        <h1 className="title">S'mores</h1>
        <Link to="/posts" className="hover:text-toast">
          Back to My Posts
        </Link>
      </nav>

      <main className="mx-auto max-w-2xl px-4 py-6 sm:py-12">
        <h2 className="font-title text-4xl font-bold">Share a recipe</h2>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-6 rounded-3xl bg-white p-4 sm:p-7 shadow-lg"
        >
          <label className="flex flex-col gap-1.5 font-bold">
            Recipe title
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="S'mores"
              maxLength={100}
              required
              className={`${inputClass} w-full font-normal`}
            />
          </label>
  
          <label className="flex flex-col gap-1.5 font-bold">
            Short description (optional)
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Melted chocolate under toasted marshmallows"
              maxLength={300}
              className={`${inputClass} w-full font-normal`}
            />
          </label>

          <fieldset disabled={submitting}>
            <legend className="mb-2 font-bold">Recipe photo (optional)</legend>
            <div className="rounded-2xl border border-dashed border-darker-graham bg-cream p-4 text-center">
              {photo && (
                <>
                  <img
                    src={photo.preview}
                    alt="Recipe preview"
                    className="mx-auto max-h-60 rounded-xl object-contain"
                    onError={() => {
                      setPhoto(null)
                      setPhotoError("This photo could not be opened. Choose a different file.")
                    }}
                  />
                  <p className="my-2 truncate text-sm text-muted">{photo.file.name}</p>
                </>
              )}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="cursor-pointer rounded-xl bg-toast-dark px-4 py-2 font-semibold text-white hover:bg-chocolate focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-toast-dark">
                  {photo ? 'Change photo' : 'Choose photo'}
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                    className="sr-only"
                    aria-describedby="photo-help"
                    onChange={choosePhoto}
                  />
                </label>
                {(photo || photoError) && (
                  <button type="button" className="cursor-pointer py-2 font-semibold text-berry hover:underline"
                    onClick={() => { setPhoto(null); setPhotoError('') }}>
                    {photo ? 'Remove photo' : 'Continue without photo'}
                  </button>
                )}
              </div>
              <p id="photo-help" className="mt-2 text-sm text-muted">JPG or PNG · Up to 5 MB</p>
              {photoError && <p role="alert" className="mt-2 font-semibold text-berry">{photoError}</p>}
            </div>
          </fieldset>

          <div className="flex flex-wrap gap-6">
            <label className="flex flex-col gap-1.5 font-bold">
              Meal type
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`${inputClass} w-44 cursor-pointer font-normal`}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {capitalize(item)}
                  </option>
                ))}
              </select>
            </label>

          <label className="flex flex-col gap-1.5 font-bold">
            Cook time (minutes)
            <input
              type="number"
              min="1"
              max="1440"
              step="1"
              value={cookTime}
              onChange={(e) => setCookTime(e.target.value)}
              placeholder="15"
              required
              className={`${inputClass} w-44 font-normal`}
            />
          </label>
        </div>

          {/* Ingredients */}
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 font-bold">Ingredients</legend>
            {ingredients.map((item, index) => (
              <div key={index} className="grid grid-cols-[1fr_auto] gap-2 sm:flex">
                <input
                  value={item.amount}
                  onChange={(e) =>
                    updateIngredient(index, "amount", e.target.value)
                  }
                  placeholder="Amount"
                  aria-label={`Ingredient ${index + 1} amount`}
                  className={`${inputClass} w-full sm:w-32 sm:shrink-0`}
                />
                <input
                  value={item.name}
                  onChange={(e) =>
                    updateIngredient(index, "name", e.target.value)
                  }
                  placeholder="Ingredient"
                  aria-label={`Ingredient ${index + 1} name`}
                  className={`${inputClass} col-start-1 w-full min-w-0 sm:flex-1`}
                />
                {ingredients.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeIngredient(index)}
                    aria-label={`Remove ingredient ${index + 1}`}
                    className="col-start-2 row-span-2 row-start-1 cursor-pointer self-center px-3 text-xl font-bold hover:text-toast-dark"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addIngredient}
              className={`${smallButton} self-start`}
            >
              + Add ingredient
            </button>
          </fieldset>

          {/* Steps */}
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 font-bold">Steps</legend>
            {steps.map((step, index) => (
              <div key={index} className="flex gap-2">
                <textarea
                  value={step}
                  onChange={(e) => updateStep(index, e.target.value)}
                  placeholder={`Step ${index + 1}`}
                  aria-label={`Step ${index + 1}`}
                  rows={2}
                  className="min-w-0 flex-1 resize-y rounded-2xl border-2 border-darker-graham bg-white px-4 py-3"
                />
                {steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStep(index)}
                    aria-label={`Remove step ${index + 1}`}
                    className="px-3 text-xl font-bold hover:text-toast-dark"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addStep}
              className={`${smallButton} self-start`}
            >
              + Add step
            </button>
          </fieldset>

          {/* Tags */}
          <fieldset>
            <legend className="mb-2 font-bold">Tags</legend>
            <div className="flex flex-wrap gap-2">
              {dietTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  aria-pressed={tags.includes(tag)}
                  className={`rounded-full border-2 border-chocolate px-5 py-2 ${
                    tags.includes(tag) ? "bg-chocolate text-cream" : "bg-white"
                  }`}
                >
                  {capitalize(tag)}
                </button>
              ))}
            </div>
          </fieldset>

          {error && (
            <p role="alert" className="text-center font-bold text-berry">
              {error}
            </p>
          )}         

          <button
            type="submit"
            disabled={submitting || Boolean(photoError)}
            className="cursor-pointer rounded-full bg-toast-dark py-3 text-lg font-bold text-white transition hover:bg-chocolate disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Posting...' : 'Post recipe'}
          </button>
        </form>
      </main>
    </div>
  );
}

export default PostRecipe;
