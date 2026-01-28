import { Link } from 'react-router-dom'

const Button = ({ 
  children, 
  to, 
  variant = 'primary', 
  className = '',
  onClick,
  type = 'button'
}) => {
  const baseStyles = 'inline-block px-8 py-3 text-sm font-semibold transition-all duration-200'
  
  const variants = {
    primary: 'bg-gold text-navy hover:bg-gold-dark',
    secondary: 'bg-navy text-white hover:bg-navy-light',
    outline: 'border-2 border-gold text-gold hover:bg-gold hover:text-navy'
  }

  const styles = `${baseStyles} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  )
}

export default Button
