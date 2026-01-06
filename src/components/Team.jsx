import { ShieldCheck, GraduationCap, BadgeCheck, ClipboardCheck, Users } from 'lucide-react'

export default function Team() {
  const processes = [
    {
      icon: ShieldCheck,
      title: 'Background Check',
      description: 'Verifikasi identitas, catatan kriminal, dan referensi dari pekerjaan sebelumnya.',
    },
    {
      icon: GraduationCap,
      title: 'Training',
      description: 'Training intensif 1 minggu covering teknik cleaning, customer service, dan safety.',
    },
    {
      icon: BadgeCheck,
      title: 'Uniform & ID',
      description: 'Semua cleaner datang dengan uniform Sparkle Clean dan ID card dengan foto.',
    },
    {
      icon: ClipboardCheck,
      title: 'Supervision',
      description: 'Quality check random untuk memastikan standar terjaga.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Tim yang Bisa Anda <span className="text-primary">Percaya</span>
          </h2>
          <p className="text-lg text-gray-600">
            Semua cleaner kami melalui proses seleksi ketat
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Process Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {processes.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-background rounded-2xl p-6 border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>

          {/* Team Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?w=800&q=80"
                alt="Professional cleaning team"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>

            {/* Stats Overlay */}
            <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-bold text-secondary">50+</p>
                    <p className="text-sm text-gray-500">Trained Cleaners</p>
                  </div>
                </div>
                <div className="h-12 w-px bg-gray-200" />
                <div className="text-center">
                  <p className="font-heading text-2xl font-bold text-accent">100%</p>
                  <p className="text-sm text-gray-500">Verified</p>
                </div>
                <div className="h-12 w-px bg-gray-200" />
                <div className="text-right">
                  <p className="font-heading text-2xl font-bold text-primary">1 week</p>
                  <p className="text-sm text-gray-500">Training</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
