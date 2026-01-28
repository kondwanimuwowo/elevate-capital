import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ValueCard from '../components/ValueCard'
import Card from '../components/Card'
import { content } from '../data/content'

const About = () => {
  const { vision, mission, coreValues, strategicImpact, whyChooseUs } = content

  return (
    <div>
      <PageHero
        title="About Elevate Capital"
        subtitle="Who We Are"
        description="We bridge the gap between business ideas and the systems that help businesses thrive and scale in emerging markets."
      />

      {/* Vision & Mission */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-navy mb-6">
                <span className="gold-underline">{vision.title}</span>
              </h2>
              <p className="text-lg text-neutral-400 leading-relaxed">
                {vision.text}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-navy mb-6">
                <span className="gold-underline">{mission.title}</span>
              </h2>
              <p className="text-lg text-neutral-400 leading-relaxed">
                {mission.text}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>Core Values</SectionHeading>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ValueCard title={value.title} description={value.description} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Impact */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading centered>Strategic Impact</SectionHeading>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-lg text-neutral-400 leading-relaxed"
            >
              {strategicImpact.intro}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading centered>Why Choose Elevate Capital?</SectionHeading>
          
          <div className="space-y-8 max-w-5xl mx-auto">
            {whyChooseUs.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover={false}>
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                      <span className="text-navy font-bold text-xl">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-navy mb-3">{reason.title}</h3>
                      <p className="text-neutral-400 leading-relaxed">{reason.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
