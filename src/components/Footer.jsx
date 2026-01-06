import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  const services = [
    { name: 'Home Cleaning', href: '#layanan' },
    { name: 'Deep Cleaning', href: '#layanan' },
    { name: 'Office Cleaning', href: '#layanan' },
    { name: 'Move In/Out', href: '#layanan' },
    { name: 'Post-Construction', href: '#layanan' },
  ]

  const info = [
    { name: 'Pricing', href: '#harga' },
    { name: 'Coverage Area', href: '#coverage' },
    { name: 'Our Team', href: '#tim' },
    { name: 'FAQ', href: '#faq' },
  ]

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="font-heading font-bold text-xl">Sparkle Clean</span>
            </a>
            <p className="text-gray-400 mb-6">
              Professional Cleaning You Can Trust
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/sparkleclean"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/sparkleclean"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map(({ name, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Info</h3>
            <ul className="space-y-3">
              {info.map(({ name, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/62812SPARKLE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span>0812-SPARKLE</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:021555CLEAN"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span>021-555-CLEAN</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@sparkleclean.id"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-primary" />
                  <span>hello@sparkleclean.id</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Sparkle Clean. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Created by <a href="https://creativism.id" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-light transition-colors">Creativism</a>
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
