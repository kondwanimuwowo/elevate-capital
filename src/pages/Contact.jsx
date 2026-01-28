import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import { content } from '../data/content'

const Contact = () => {
  const { company } = content
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic would go here
    console.log('Form submitted:', formData)
    alert('Thank you for your message. We will be in touch shortly.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: ''
    })
  }

  return (
    <div>
      <PageHero
        title="Get in Touch"
        subtitle="Contact Us"
        description="Ready to discuss how Elevate Capital can support your business growth? We're here to help."
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-navy mb-2">
                <span className="gold-underline">Send Us a Message</span>
              </h2>
              <p className="text-neutral-400 mb-8 mt-6">
                Fill out the form below and our team will respond within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-100 focus:border-gold focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-100 focus:border-gold focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-100 focus:border-gold focus:outline-none transition-colors"
                    placeholder="+260 XXX XXX XXX"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-navy mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-100 focus:border-gold focus:outline-none transition-colors"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-navy mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-neutral-100 focus:border-gold focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your business and funding needs..."
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full sm:w-auto">
                  <Send className="inline mr-2" size={18} />
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-navy mb-2">
                <span className="gold-underline">Contact Information</span>
              </h2>
              <p className="text-neutral-400 mb-12 mt-6">
                Reach out to us directly using the contact details below.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                    <MapPin size={24} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy mb-2">Our Office</h3>
                    <p className="text-neutral-400">
                      {company.address.street}<br />
                      {company.address.city}<br />
                      {company.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                    <Phone size={24} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy mb-2">Phone</h3>
                    <a
                      href={`tel:${company.phone}`}
                      className="text-neutral-400 hover:text-gold transition-colors"
                    >
                      {company.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                    <Mail size={24} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy mb-2">Email</h3>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-neutral-400 hover:text-gold transition-colors"
                    >
                      {company.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-12 bg-neutral-100 border border-neutral-100 h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-gold mx-auto mb-4" />
                  <p className="text-neutral-400 font-semibold">Lusaka, Zambia</p>
                  <p className="text-sm text-neutral-400 mt-2">Salama Park</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="mt-12 bg-navy text-white p-8">
                <h3 className="text-xl font-bold mb-4">Business Hours</h3>
                <div className="space-y-2 text-neutral-100">
                  <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p>Saturday: By Appointment</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
