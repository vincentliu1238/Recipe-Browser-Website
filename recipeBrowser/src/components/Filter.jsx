const Filter = ({ onChange }) => {
    const options = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Snack"];
    
    const handleChange = (e) => {
        onChange?.(e.target.value);
    };

    return (
        <select onChange={handleChange} className="bg-graham border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-toast">
            {options.map((option) => (
                <option key={option} value={option.toLowerCase()}>
                    {option}
                </option>
            ))}
        </select>
    )
}

export default Filter