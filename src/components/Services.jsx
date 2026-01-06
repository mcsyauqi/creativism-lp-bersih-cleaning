import { Home, Sparkles, Building2, Truck, Hammer, Plus, Clock, Tag, Users } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Home,
      name: 'Regular Home Cleaning',
      description: 'Cleaning rutin untuk maintain kebersihan rumah',
      coverage: [
        'Menyapu dan mengepel semua lantai',
        'Debu semua permukaan dan furniture',
        'Membersihkan kamar mandi',
        'Membersihkan dapur (counter, kompor, sink)',
        'Merapikan tempat tidur',
        'Buang sampah',
      ],
      duration: '2-4 jam tergantung ukuran',
      price: 'Mulai Rp 150.000',
      bestFor: 'Weekly atau bi-weekly maintenance',
      popular: true,
    },
    {
      icon: Sparkles,
      name: 'Deep Cleaning',
      description: 'Cleaning menyeluruh sampai ke detail yang biasanya terlewat',
      coverage: [
        'Everything in Regular, plus:',
        'Dalam lemari dan laci',
        'Behind dan under furniture',
        'Baseboard dan kusen',
        'Inside appliances (oven, microwave, kulkas)',
        'Window cleaning (interior)',
        'Fan dan AC filter',
      ],
      duration: '4-8 jam',
      price: 'Mulai Rp 400.000',
      bestFor: 'Quarterly deep clean atau sebelum acara penting',
      popular: false,
    },
    {
      icon: Building2,
      name: 'Office Cleaning',
      description: 'Jaga kebersihan workspace untuk produktivitas',
      coverage: [
        'Lantai dan karpet',
        'Meja kerja dan workstation',
        'Meeting rooms',
        'Pantry dan toilet',
        'Trash management',
      ],
      options: 'Daily, weekly, atau custom schedule',
      price: 'Custom quote based on size',
      bestFor: 'Kantor dan co-working space',
      popular: false,
    },
    {
      icon: Truck,
      name: 'Move In/Out Cleaning',
      description: 'Bersihkan total sebelum pindah masuk atau setelah pindah keluar',
      coverage: [
        'Comprehensive deep cleaning untuk unit kosong',
        'Seluruh ruangan',
        'Kitchen appliances inside-out',
        'Bathroom fixtures',
        'Cabinets dan wardrobes',
        'Windows',
      ],
      duration: '1 hari penuh',
      price: 'Mulai Rp 600.000',
      bestFor: 'New home, end of lease',
      popular: false,
    },
    {
      icon: Hammer,
      name: 'Post-Construction',
      description: 'Bersihkan debu dan debris setelah renovasi',
      coverage: [
        'Heavy duty cleaning termasuk:',
        'Sisa material konstruksi',
        'Debu di semua permukaan',
        'Lantai (termasuk grout jika perlu)',
        'Window frames dan glass',
      ],
      price: 'Custom quote',
      bestFor: 'Setelah renovasi atau konstruksi',
      popular: false,
    },
  ]

  const addOns = [
    { name: 'Laundry & ironing', price: 'Rp 100.000' },
    { name: 'Inside fridge cleaning', price: 'Rp 75.000' },
    { name: 'Inside oven cleaning', price: 'Rp 75.000' },
    { name: 'Window exterior (per unit)', price: 'Rp 30.000' },
    { name: 'Carpet shampooing', price: 'Rp 50.000/m²' },
  ]

  return (
    <section id="layanan" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Layanan <span className="text-primary">Kami</span>
          </h2>
          <p className="text-lg text-gray-600">
            Pilih layanan sesuai kebutuhan Anda
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map(({ icon: Icon, name, description, coverage, duration, options, price, bestFor, popular }) => (
            <div
              key={name}
              className={`relative bg-white rounded-2xl p-6 border transition-all hover:shadow-xl ${
                popular ? 'border-primary shadow-lg ring-2 ring-primary/20' : 'border-gray-100 hover:border-primary/30'
              }`}
            >
              {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-secondary">{name}</h3>
                  <p className="text-sm text-gray-500">{description}</p>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {coverage.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-accent mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 pt-4 border-t border-gray-100">
                {duration && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{duration}</span>
                  </div>
                )}
                {options && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{options}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Tag className="w-4 h-4 text-primary" />
                  <span className="font-semibold text-primary">{price}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Users className="w-4 h-4" />
                  <span>Best for: {bestFor}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
              <Plus className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-secondary">Add-Ons</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {addOns.map(({ name, price }) => (
              <div key={name} className="flex items-center justify-between sm:flex-col sm:items-start gap-2 p-4 bg-background rounded-xl">
                <span className="text-gray-700 font-medium">{name}</span>
                <span className="text-primary font-semibold">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
