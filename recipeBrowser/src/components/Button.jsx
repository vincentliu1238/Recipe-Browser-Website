const Button = ({ children, onClick,className= "" }) => {
  return (
    <button onClick={onClick} className={`bg-graham text-chocolate px-4 py-2 rounded-full font-bold hover:bg-toast ${className}`}>
        {children}
    </button>
  )
}

export default Button