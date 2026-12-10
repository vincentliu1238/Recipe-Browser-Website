const variants = {
  default: 'bg-graham/45 text-chocolate hover:bg-graham',
  accent: 'bg-toast-dark text-white hover:bg-chocolate',
  outline: 'border border-line bg-white text-chocolate hover:bg-graham/25',
}


const Button = ({ children, className= "", variant="default", type="button", ...props }) => {
  return (
    <button
    type={type}
    className={`${variants[variant]} cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    {...props}
  >
      {children}
    </button>
  )
}

export default Button