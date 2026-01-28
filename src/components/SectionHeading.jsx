const SectionHeading = ({ children, className = '', centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className={`text-3xl md:text-4xl font-bold text-navy mb-4 ${centered ? 'inline-block' : ''}`}>
        <span className="gold-underline">{children}</span>
      </h2>
    </div>
  )
}

export default SectionHeading
