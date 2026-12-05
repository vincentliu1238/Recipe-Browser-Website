const Filter = ({ onChange }) => {
    const handleChange = (e) => {
        onChange?.(e.target.value)
    }

    return (
        <select onChange={handleChange} className="bg-graham border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-toast">
            <option value="">All</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="dessert">Dessert</option>
        </select>
    )
}

export default Filter