import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, Shield } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { content } from '../data/content'

const Solutions = () => {
  const { services, servicesIntegration } = content

  const serviceIcons = {
    'Business Funding': <DollarSign size={40} />,
    'Business Development': <TrendingUp size={40} />,
    'Collateral Management': <Shield size={40} />
  }

  return (
    <div>
      <PageHero
        title="Service Catalogue"
        subtitle="Our Solutions"
        description="Comprehensive business solutions designed to empower enterprises at every stage of growth. Our services integrate structured funding, strategic business development and disciplined collateral management."
      />

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  impact={service.impact}
                  icon={serviceIcons[service.title]}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Statement */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-navy text-white p-12 text-center"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                A Strategic Growth Partner
              </h2>
              <p className="text-lg text-neutral-100 leading-relaxed">
                {servicesIntegration}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Breakdown */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>How Our Services Work Together</SectionHeading>

          <div className="max-w-4xl mx-auto space-y-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                  <DollarSign size={32} className="text-navy" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-navy mb-4">Business Funding</h3>
                  <p className="text-neutral-400 leading-relaxed mb-4">
                    We provide businesses with the funding accompanied by systems that develop investor-ready business plans. Furthermore, we provide flexible repayment plans.
                  </p>
                  <p className="text-neutral-400 leading-relaxed">
                    Our funding model ensures that business operations are structured for the business to effectively operate without constraints and budget restrictions.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                  <TrendingUp size={32} className="text-navy" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-navy mb-4">Business Development</h3>
                  <p className="text-neutral-400 leading-relaxed mb-4">
                    We strengthen internal operations for businesses through business restructuring, operational optimization, and leadership coaching.
                  </p>
                  <p className="text-neutral-400 leading-relaxed">
                    We do so to actualize and enhance efficiency, build scalable systems, and position businesses for long-term success.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                  <Shield size={32} className="text-navy" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-navy mb-4">Collateral Management</h3>
                  <p className="text-neutral-400 leading-relaxed mb-4">
                    Our systems are built to protect the assets behind funding through rigorous valuation, continuous monitoring, and transparent reporting.
                  </p>
                  <p className="text-neutral-400 leading-relaxed">
                    This not only safeguards investors and businesses, but also reduces risk and ensures accountability at every step of funding and recovery processes.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Solutions
