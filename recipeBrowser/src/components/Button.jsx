// create two different button styles
const variants = {
  default: 'bg-graham text-chocolate hover:bg-toast',
  accent: 'bg-toast text-white hover:bg-chocolate',
}

//{...props} spread operator: allow component to accept additional properties
//and pass them directly to the HTML button
const Button = ({ children, className= "", variant="default", type="button", ...props }) => {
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