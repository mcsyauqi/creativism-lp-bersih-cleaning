import { Calendar, Eye, Home, Sparkles, Building2, Truck, ShieldCheck, Briefcase, Award } from 'lucide-react'

export default function Hero() {
  const services = [
    { icon: Home, label: 'Home Cleaning' },
    { icon: Sparkles, label: 'Deep Cleaning' },
    { icon: Building2, label: 'Office Cleaning' },
    { icon: Truck, label: 'Move In/Out' },
  ]

  const trustBadges = [
    { icon: ShieldCheck, label: 'Staff Background Checked' },
    { icon: Briefcase, label: 'Peralatan Sendiri' },
    { icon: Award, label: 'Garansi Kepuasan' },
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-white to-background-alt pt-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-primary rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-accent rounded-full animate-pulse delay-300" />
      <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-primary-light rounded-full animate-pulse delay-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-full px-4 py-2 shadow-sm">
              <span className="flex items-center gap-1 text-sm font-medium text-gray-700">
                <span className="text-yellow-500">★</span>
                <span>Trusted by 2,000+ Homes & Offices</span>
                <span className="mx-2 text-gray-300">|</span>
                <span>4.9 Rating</span>
                <span className="mx-2 text-gray-300">|</span>
                <span className="text-accent">100% Background Checked Staff</span>
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary leading-tight">
                Rumah Bersih,{' '}
                <span className="text-primary">Hidup Lebih Nyaman</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-xl">
                Jasa cleaning profesional dengan staff terlatih dan terpercaya. Booking mudah, harga transparan, hasil dijamin memuaskan. Anda fokus yang penting, biar kebersihan urusan kami.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-lg hover:shadow-primary/25"
              >
                <Calendar className="w-5 h-5" />
                Booking Sekarang
              </a>
              <a
                href="#harga"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-secondary border-2 border-gray-200 hover:border-primary px-8 py-4 rounded-full font-semibold text-lg transition-all"
              >
                <Eye className="w-5 h-5" />
                Lihat Harga
              </a>
            </div>

            {/* Quick Service Buttons */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Layanan Populer</p>
              <div className="flex flex-wrap gap-3">
                {services.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#layanan"
                    className="inline-flex items-center gap-2 bg-white hover:bg-primary hover:text-white text-gray-700 border border-gray-200 hover:border-primary px-4 py-2 rounded-full text-sm font-medium transition-all"
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-200">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-gray-600">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
                alt="Clean modern living room"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              {/* Overlay with sparkle effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
            </div>

            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 z-20 animate-bounce-slow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-secondary">100% Verified</p>
                  <p className="text-sm text-gray-500">Background Checked</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 z-20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-secondary">2,000+</p>
                  <p className="text-sm text-gray-500">Happy Customers</p>
                </div>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-dashed border-primary/10 rounded-full" />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-dashed border-accent/10 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
