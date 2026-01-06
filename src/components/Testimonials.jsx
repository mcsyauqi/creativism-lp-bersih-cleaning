import { Star, Quote, Home, Building2, MapPin } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: 'Working parents dengan 2 anak kecil, rumah selalu berantakan. Sejak pakai Sparkle Clean weekly, stress level turun drastis. Pulang kerja rumah sudah bersih rapi. Life changing!',
      name: 'Ibu Rina',
      service: 'Weekly Home Cleaning',
      location: 'Kemang, Jakarta Selatan',
      rating: 5,
      avatar: 'R',
    },
    {
      quote: 'Sudah coba berbagai cleaning service, Sparkle Clean paling konsisten. Siapapun yang datang, hasilnya sama bagusnya. Dan mereka on-time, which is rare.',
      name: 'Bapak Hendro',
      service: 'Bi-weekly Cleaning',
      location: 'PIK, Jakarta Utara',
      rating: 5,
      avatar: 'H',
    },
    {
      quote: 'Untuk kantor kami, reliability itu penting. Sparkle Clean tidak pernah miss schedule dalam 1 tahun. Very professional.',
      name: 'Office Manager, Tech Startup',
      service: 'Daily Office Cleaning',
      location: 'SCBD, Jakarta',
      rating: 5,
      avatar: 'O',
    },
  ]

  const stats = [
    { value: '2,000+', label: 'Rumah dilayani' },
    { value: '50+', label: 'Corporate clients' },
    { value: '4.9/5', label: 'Average rating' },
    { value: '99%', label: 'On-time rate' },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Kata <span className="text-primary">Mereka</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map(({ quote, name, service, location, rating, avatar }) => (
            <div
              key={name}
              className="relative bg-background rounded-3xl p-8 border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Quote className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4 pt-2">
                {[...Array(rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-heading text-lg font-bold text-primary">{avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-secondary">{name}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Home className="w-3 h-3" />
                    <span>{service}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span>{location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-heading text-3xl lg:text-4xl font-bold text-white mb-2">
                  {value}
                </p>
                <p className="text-white/80">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
