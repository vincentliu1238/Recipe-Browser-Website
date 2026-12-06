const Button = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-graham text-chocolate px-4 py-2 rounded-full font-bold hover:bg-toast"
    >
      {children}
    </button>
  )
}

export default Button