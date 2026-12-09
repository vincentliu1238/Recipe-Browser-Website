const variants = {
  default: 'bg-graham text-chocolate hover:bg-toast',
  accent: 'bg-toast-dark text-white hover:bg-chocolate',
  outline: 'border-2 border-chocolate bg-white text-chocolate hover:bg-chocolate hover:text-cream',
}

const Button = ({ children, className = '', variant = 'default', type = 'button', ...props }) => {
  return (
    <button
      type={type}
      className={`${variants[variant]} cursor-pointer rounded-full px-4 py-2 font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button