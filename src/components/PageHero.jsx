import { motion } from 'framer-motion'

const PageHero = ({ title, subtitle, description }) => {
  return (
    <section className="bg-navy text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {subtitle && (
            <p className="text-gold font-semibold mb-4">{subtitle}</p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-neutral-100 leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default PageHero
