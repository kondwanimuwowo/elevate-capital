import Card from './Card'

const ValueCard = ({ title, description }) => {
  return (
    <Card>
      <h3 className="text-xl font-bold text-navy mb-4">{title}</h3>
      <p className="text-neutral-400 leading-relaxed">{description}</p>
    </Card>
  )
}

export default ValueCard
