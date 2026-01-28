import Card from './Card'

const RiskPillar = ({ title, points }) => {
  return (
    <Card>
      <h3 className="text-xl font-bold text-navy mb-6">{title}</h3>
      <ul className="space-y-3">
        {points.map((point, index) => (
          <li key={index} className="flex items-start space-x-3">
            <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0" />
            <p className="text-neutral-400 leading-relaxed">{point}</p>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export default RiskPillar
