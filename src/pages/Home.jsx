import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp, Users, Shield } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { content } from '../data/content'

const Home = () => {
  const { company, whoWeAre, vision, mission, strategicImpact, services, investmentModels } = content

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy text-white py-28 lg:py-40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              Structured Capital.<br />
              <span className="text-gold">Sustainable Growth.</span>
            </h1>
            <p className="text-xl text-neutral-100 mb-12 leading-relaxed max-w-2xl">
              {whoWeAre.purpose}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button to="/solutions" variant="primary">
                Explore Solutions
              </Button>
              <Button to="/contact" variant="outline">
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
                <span className="gold-underline">Who We Are</span>
              </h2>
              <p className="text-neutral-400 leading-relaxed mb-6">
                {whoWeAre.intro}
              </p>
              <p className="text-neutral-400 leading-relaxed">
                {whoWeAre.solution}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-neutral-50 p-8 border border-neutral-100"
            >
              <p className="text-lg text-neutral-400 leading-relaxed italic">
                "{whoWeAre.purpose}"
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Impact */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp size={32} className="text-navy" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">{vision.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{vision.text}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} className="text-navy" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">{mission.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{mission.text}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={32} className="text-navy" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Strategic Impact</h3>
              <p className="text-neutral-400 leading-relaxed">{strategicImpact.intro}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionHeading centered>Our Solutions</SectionHeading>
            <p className="text-lg text-neutral-400 max-w-3xl mx-auto">
              Comprehensive business solutions designed to empower enterprises at every stage of growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  impact={service.impact}
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/solutions" variant="secondary">
              View All Solutions <ArrowRight className="inline ml-2" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Investment Models Preview */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionHeading centered>How We Invest</SectionHeading>
            <p className="text-lg text-neutral-400 max-w-3xl mx-auto">
              Flexible funding structures designed to meet diverse business needs and growth stages.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {investmentModels.map((model, index) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-neutral-100 p-8"
              >
                <h3 className="text-xl font-bold text-navy mb-2">{model.title}</h3>
                <p className="text-gold font-semibold mb-4">{model.subtitle}</p>
                <p className="text-neutral-400 leading-relaxed">{model.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/investment-approach" variant="secondary">
              Learn More <ArrowRight className="inline ml-2" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Scale Your Business?
            </h2>
            <p className="text-xl text-neutral-100 mb-10 max-w-2xl mx-auto">
              Partner with Elevate Capital to access structured funding, strategic guidance, and sustainable growth solutions.
            </p>
            <Button to="/contact" variant="primary">
              Start the Conversation
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
