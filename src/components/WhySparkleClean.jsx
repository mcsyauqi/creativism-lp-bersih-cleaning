import { ShieldCheck, ClipboardList, Package, Heart } from 'lucide-react'

export default function WhySparkleClean() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Staff Terverifikasi',
      description: 'Semua cleaner kami melalui background check, referensi terverifikasi, dan training intensif. Anda tahu siapa yang masuk ke rumah Anda.',
      color: 'primary',
    },
    {
      icon: ClipboardList,
      title: 'Standar Konsisten',
      description: 'Kami menggunakan checklist detail untuk setiap jenis cleaning. Hasilnya consistent, tidak tergantung siapa yang datang.',
      color: 'accent',
    },
    {
      icon: Package,
      title: 'Bawa Semua Peralatan',
      description: 'Cleaner datang dengan semua peralatan dan produk cleaning yang dibutuhkan. Anda tidak perlu provide apapun.',
      color: 'primary',
    },
    {
      icon: Heart,
      title: 'Garansi Kepuasan',
      description: 'Tidak puas dengan hasil? Hubungi kami dalam 24 jam, kami akan re-clean gratis. No questions asked.',
      color: 'accent',
    },
  ]

  const getColorClasses = (color) => {
    if (color === 'primary') {
      return {
        bg: 'bg-primary/10',
        icon: 'text-primary',
        border: 'border-primary/20',
        hover: 'group-hover:bg-primary group-hover:text-white',
      }
    }
    return {
      bg: 'bg-accent/10',
      icon: 'text-accent',
      border: 'border-accent/20',
      hover: 'group-hover:bg-accent group-hover:text-white',
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Kenapa Pilih <span className="text-primary">Sparkle Clean</span>?
          </h2>
          <p className="text-lg text-gray-600">
            Cleaning service yang bisa Anda percaya
          </p>
        </div>

        {/* Trust Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map(({ icon: Icon, title, description, color }) => {
            const colors = getColorClasses(color)
            return (
              <div
                key={title}
                className="group bg-background hover:bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${colors.hover}`}>
                  <Icon className={`w-7 h-7 ${colors.icon} transition-colors duration-300 group-hover:text-white`} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-secondary mb-3">
                  {title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Additional Trust Indicator */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 via-background to-accent/5 rounded-3xl p-8 lg:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="font-heading text-4xl lg:text-5xl font-bold text-primary mb-2">2,000+</p>
              <p className="text-gray-600 font-medium">Rumah Dilayani</p>
            </div>
            <div>
              <p className="font-heading text-4xl lg:text-5xl font-bold text-accent mb-2">99%</p>
              <p className="text-gray-600 font-medium">On-Time Rate</p>
            </div>
            <div>
              <p className="font-heading text-4xl lg:text-5xl font-bold text-primary mb-2">4.9/5</p>
              <p className="text-gray-600 font-medium">Rating Pelanggan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
