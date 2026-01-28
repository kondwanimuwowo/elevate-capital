import Card from './Card'

const InvestmentCard = ({ title, subtitle, description, details, additional }) => {
  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-2xl font-bold text-navy mb-2">{title}</h3>
        {subtitle && <p className="text-gold font-semibold">{subtitle}</p>}
      </div>
      <p className="text-neutral-400 leading-relaxed mb-4">{description}</p>
      <p className="text-neutral-400 leading-relaxed">{details}</p>
      {additional && (
        <p className="text-neutral-400 leading-relaxed mt-4 pt-4 border-t border-neutral-100">
          {additional}
        </p>
      )}
    </Card>
  )
}

export default InvestmentCard
