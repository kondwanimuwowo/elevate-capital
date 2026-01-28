import { motion } from 'framer-motion'
import { FileCheck, Download } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import RiskPillar from '../components/RiskPillar'
import Card from '../components/Card'
import { content } from '../data/content'

const RiskCompliance = () => {
  const { riskManagement, compliance } = content

  return (
    <div>
      <PageHero
        title="Risk & Compliance"
        subtitle="Risk Management Framework"
        description={riskManagement.intro}
      />

      {/* Risk Framework Pillars */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>Four Pillars of Risk Management</SectionHeading>

          <div className="grid md:grid-cols-2 gap-8">
            {riskManagement.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <RiskPillar title={pillar.title} points={pillar.points} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Management Benefits */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>Protecting Value at Every Step</SectionHeading>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Investor Protection</h3>
              <p className="text-neutral-400 leading-relaxed">
                Rigorous assessment and continuous monitoring safeguard investor capital and ensure accountability throughout the investment lifecycle.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Business Security</h3>
              <p className="text-neutral-400 leading-relaxed">
                Our framework helps businesses identify and address operational risks early, building resilience and sustainable growth capacity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Transparent Reporting</h3>
              <p className="text-neutral-400 leading-relaxed">
                Regular performance updates and clear communication ensure all stakeholders have visibility into business progress and risk exposure.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>Compliance & Registration</SectionHeading>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-lg text-neutral-400 leading-relaxed">
                {compliance.intro}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {compliance.certificates.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <FileCheck size={32} className="text-gold" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-navy mb-2">{cert.name}</h3>
                        <p className="text-sm text-neutral-400 mb-1">{cert.type}</p>
                        <p className="text-sm text-neutral-400">{cert.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-neutral-50 border border-neutral-100 p-8 text-center"
            >
              <Download size={40} className="text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold text-navy mb-3">Certificate Availability</h3>
              <p className="text-neutral-400 leading-relaxed mb-6">
                {compliance.note}
              </p>
              <a
                href={`mailto:${content.company.email}?subject=Compliance Certificate Request`}
                className="inline-block px-8 py-3 bg-navy text-white font-semibold hover:bg-navy-light transition-all duration-200"
              >
                Request Certificates
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Regulatory Standards */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>Our Commitment to Compliance</SectionHeading>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <p className="text-lg text-neutral-400 leading-relaxed">
                Elevate Capital operates in full compliance with all applicable regulatory requirements in Zambia and maintains the highest standards of corporate governance and financial transparency.
              </p>
              <p className="text-lg text-neutral-400 leading-relaxed">
                We are committed to maintaining our regulatory standing and continuously updating our compliance framework to align with evolving legal and industry standards.
              </p>
              <p className="text-lg text-neutral-400 leading-relaxed">
                Our adherence to regulatory requirements ensures that our clients and partners can engage with confidence, knowing that all our operations are conducted with integrity and full legal compliance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RiskCompliance
