import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import { content } from '../data/content'

const Footer = () => {
  const { company } = content

  const footerLinks = [
    { path: '/about', label: 'About' },
    { path: '/solutions', label: 'Solutions' },
    { path: '/investment-approach', label: 'How We Invest' },
    { path: '/risk-compliance', label: 'Risk & Compliance' },
    { path: '/contact', label: 'Contact' }
  ]

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold mb-4">
              ELEVATE <span className="text-gold">CAPITAL</span>
            </div>
            <p className="text-neutral-100 text-sm mb-6 max-w-md">
              {company.tagline}
            </p>
            <p className="text-neutral-100 text-sm max-w-md">
              Empowering growth-oriented businesses with structured funding, strategic development, and disciplined collateral management.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-neutral-100 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold mt-1 flex-shrink-0" />
                <span className="text-neutral-100 text-sm">
                  {company.address.street}<br />
                  {company.address.city}, {company.address.country}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${company.phone}`}
                  className="text-neutral-100 text-sm hover:text-gold transition-colors"
                >
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold flex-shrink-0" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-neutral-100 text-sm hover:text-gold transition-colors"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-light mt-12 pt-8">
          <p className="text-neutral-100 text-sm text-center">
            © {new Date().getFullYear()} Elevate Capital. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
