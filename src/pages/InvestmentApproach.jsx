import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import InvestmentCard from '../components/InvestmentCard'
import { content } from '../data/content'

const InvestmentApproach = () => {
  const { businessModel, investmentModels } = content

  return (
    <div>
      <PageHero
        title="How We Invest"
        subtitle="Our Business Model"
        description={businessModel.intro}
      />

      {/* Investment Models */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>Investment Structures</SectionHeading>

          <div className="space-y-12 max-w-5xl mx-auto">
            {investmentModels.map((model, index) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <InvestmentCard
                  title={model.title}
                  subtitle={model.subtitle}
                  description={model.description}
                  details={model.details}
                  additional={model.additional}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>Flexible Funding for Every Stage</SectionHeading>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-gold">1</span>
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Retain Control</h3>
              <p className="text-neutral-400 leading-relaxed">
                Debt financing allows businesses to access growth capital while maintaining full ownership and control over strategic direction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-gold">2</span>
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Aligned Growth</h3>
              <p className="text-neutral-400 leading-relaxed">
                Equity investments create true partnerships where our success is directly tied to your business performance and long-term value creation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-gold">3</span>
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Future Flexibility</h3>
              <p className="text-neutral-400 leading-relaxed">
                Convertible instruments provide initial capital protection with the option to participate in equity upside as your business matures.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>Our Investment Process</SectionHeading>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-start space-x-6 pb-8 border-b border-neutral-100"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gold text-navy rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy mb-2">Initial Assessment</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    We evaluate your business profile, funding needs, operational maturity, and growth potential to determine the most appropriate investment structure.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-start space-x-6 pb-8 border-b border-neutral-100"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gold text-navy rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy mb-2">Structured Terms</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    We develop clearly defined investment terms, including capital amount, interest rates or equity stake, repayment schedules, and performance benchmarks.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-start space-x-6 pb-8 border-b border-neutral-100"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gold text-navy rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy mb-2">Capital Deployment</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    Funding is released according to agreed milestones and operational readiness, ensuring capital is used effectively for intended growth objectives.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-start space-x-6"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gold text-navy rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy mb-2">Ongoing Partnership</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    We provide continuous support, monitoring, and strategic guidance throughout the investment lifecycle to ensure sustainable growth and value creation.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default InvestmentApproach
