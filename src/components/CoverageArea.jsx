import { MapPin, Check, Clock, Bell } from 'lucide-react'

export default function CoverageArea() {
  const fullCoverage = [
    'Jakarta Selatan',
    'Jakarta Pusat',
    'Jakarta Barat',
    'Tangerang Selatan',
    'Depok',
  ]

  const limitedCoverage = [
    'Jakarta Timur (area tertentu)',
    'Jakarta Utara (area tertentu)',
    'Tangerang Kota',
  ]

  const comingSoon = [
    'Bekasi',
    'BSD',
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Area <span className="text-primary">Layanan</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map Visualization */}
          <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            {/* Stylized Map */}
            <div className="relative aspect-square bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl overflow-hidden">
              {/* Jakarta Region Simplified */}
              <svg viewBox="0 0 400 400" className="w-full h-full">
                {/* Background Grid */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#grid)"/>

                {/* Full Coverage Areas */}
                <circle cx="200" cy="250" r="60" fill="#0891B2" fillOpacity="0.2" stroke="#0891B2" strokeWidth="2"/>
                <circle cx="200" cy="170" r="45" fill="#0891B2" fillOpacity="0.2" stroke="#0891B2" strokeWidth="2"/>
                <circle cx="130" cy="220" r="50" fill="#0891B2" fillOpacity="0.2" stroke="#0891B2" strokeWidth="2"/>
                <circle cx="250" cy="300" r="55" fill="#0891B2" fillOpacity="0.2" stroke="#0891B2" strokeWidth="2"/>
                <circle cx="160" cy="310" r="45" fill="#0891B2" fillOpacity="0.2" stroke="#0891B2" strokeWidth="2"/>

                {/* Limited Coverage */}
                <circle cx="280" cy="180" r="40" fill="#94a3b8" fillOpacity="0.2" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>
                <circle cx="280" cy="110" r="35" fill="#94a3b8" fillOpacity="0.2" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>
                <circle cx="100" cy="180" r="35" fill="#94a3b8" fillOpacity="0.2" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>

                {/* Coming Soon */}
                <circle cx="340" cy="250" r="35" fill="#10B981" fillOpacity="0.1" stroke="#10B981" strokeWidth="2" strokeDasharray="3,6"/>
                <circle cx="80" cy="280" r="30" fill="#10B981" fillOpacity="0.1" stroke="#10B981" strokeWidth="2" strokeDasharray="3,6"/>

                {/* Center Point */}
                <circle cx="200" cy="200" r="8" fill="#0891B2"/>
                <circle cx="200" cy="200" r="15" fill="#0891B2" fillOpacity="0.3"/>

                {/* Labels */}
                <text x="200" y="260" textAnchor="middle" className="fill-gray-600 text-xs font-medium">Jaksel</text>
                <text x="200" y="175" textAnchor="middle" className="fill-gray-600 text-xs font-medium">Jakpus</text>
                <text x="130" y="230" textAnchor="middle" className="fill-gray-600 text-xs font-medium">Jakbar</text>
                <text x="250" y="310" textAnchor="middle" className="fill-gray-600 text-xs font-medium">Tangsel</text>
                <text x="160" y="320" textAnchor="middle" className="fill-gray-600 text-xs font-medium">Depok</text>
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4">
                <div className="flex flex-wrap gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary/30 border-2 border-primary" />
                    <span className="text-gray-600">Full Coverage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-gray-300/30 border-2 border-gray-400 border-dashed" />
                    <span className="text-gray-600">Limited</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-accent/10 border-2 border-accent border-dashed" />
                    <span className="text-gray-600">Coming Soon</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Coverage Lists */}
          <div className="space-y-6">
            {/* Full Coverage */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary">Full Coverage</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {fullCoverage.map((area) => (
                  <div key={area} className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Limited Coverage */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-500" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary">Limited Coverage</h3>
              </div>
              <div className="space-y-2">
                {limitedCoverage.map((area) => (
                  <div key={area} className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coming Soon */}
            <div className="bg-accent/5 rounded-2xl p-6 border border-accent/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <Bell className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary">Coming Soon</h3>
              </div>
              <div className="flex flex-wrap gap-3 mb-4">
                {comingSoon.map((area) => (
                  <span key={area} className="px-3 py-1 bg-white rounded-full text-gray-600 text-sm">
                    {area}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                Lokasi Anda tidak tercover? Masukkan ke waiting list dan kami notify ketika available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
