import Card from './Card'

const ServiceCard = ({ title, description, impact, icon }) => {
  return (
    <Card>
      {icon && <div className="text-gold mb-6">{icon}</div>}
      <h3 className="text-xl font-bold text-navy mb-4">{title}</h3>
      <p className="text-neutral-400 leading-relaxed mb-4">{description}</p>
      {impact && (
        <p className="text-neutral-400 leading-relaxed border-t border-neutral-100 pt-4 mt-4">
          {impact}
        </p>
      )}
    </Card>
  )
}

export default ServiceCard
