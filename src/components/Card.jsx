import { motion } from 'framer-motion'

const Card = ({ children, className = '', hover = true }) => {
  const cardClasses = `bg-white border border-neutral-100 p-8 ${className}`

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className={cardClasses}
      >
        {children}
      </motion.div>
    )
  }

  return <div className={cardClasses}>{children}</div>
}

export default Card
