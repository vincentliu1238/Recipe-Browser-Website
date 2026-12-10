import { capitalize, categories } from '../Filters'

// The meal-type dropdown that sits inside the search bar
const Filter = ({ value="all", onChange }) => {
    return (
        <select 
            aria-label="Meal type"
            value={value}
            onChange={(e)=> onChange?.(e.target.value)} 
            className="min-w-0 flex-1 cursor-pointer rounded-lg bg-cream px-3 py-2 text-sm font-medium sm:flex-none"
        >   
            <option value="all">All meals</option>
            {categories.map((category) => (
                <option key={category} value={category}>
                    {capitalize(category)}
                </option>
            ))}
        </select>
    )
}

export default Filter