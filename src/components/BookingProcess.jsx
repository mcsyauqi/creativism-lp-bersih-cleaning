import { useState } from 'react'
import { Calendar, CheckCircle, Sparkles, ThumbsUp, MessageCircle, Send, Phone } from 'lucide-react'

export default function BookingProcess() {
  const [formData, setFormData] = useState({
    service: '',
    size: '',
    address: '',
    date: '',
    time: '',
    name: '',
    phone: '',
  })

  const steps = [
    {
      icon: Calendar,
      number: '01',
      title: 'Pilih Layanan & Jadwal',
      description: 'Isi form online atau WhatsApp. Pilih jenis layanan, tanggal, dan waktu yang convenient.',
    },
    {
      icon: CheckCircle,
      number: '02',
      title: 'Konfirmasi & Assignment',
      description: 'Tim kami confirm booking dan assign cleaner yang sesuai. Anda dapat detail siapa yang akan datang.',
    },
    {
      icon: Sparkles,
      number: '03',
      title: 'Kami Kerjakan',
      description: 'Cleaner datang on-time dengan semua peralatan. Mereka follow checklist dan membersihkan sesuai standar.',
    },
    {
      icon: ThumbsUp,
      number: '04',
      title: 'Review & Selesai',
      description: 'Setelah selesai, cek hasil bersama. Bayar jika puas. Feedback Anda membantu kami improve.',
    },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    // Build WhatsApp message
    const message = `Halo Sparkle Clean! Saya mau booking:\n\nLayanan: ${formData.service}\nUkuran: ${formData.size}\nAlamat: ${formData.address}\nTanggal: ${formData.date}\nWaktu: ${formData.time}\nNama: ${formData.name}\nTelepon: ${formData.phone}`
    const whatsappUrl = `https://wa.me/62812SPARKLE?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="proses" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Booking Semudah <span className="text-primary">1-2-3</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map(({ icon: Icon, number, title, description }, index) => (
            <div key={title} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/30 to-primary/10" />
              )}

              <div className="relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all text-center">
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {number}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        <div id="booking" className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h3 className="font-heading text-2xl font-bold text-secondary mb-6">
              Book Sekarang
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jenis Layanan
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                >
                  <option value="">Pilih layanan...</option>
                  <option value="Regular Home Cleaning">Regular Home Cleaning</option>
                  <option value="Deep Cleaning">Deep Cleaning</option>
                  <option value="Office Cleaning">Office Cleaning</option>
                  <option value="Move In/Out Cleaning">Move In/Out Cleaning</option>
                  <option value="Post-Construction">Post-Construction</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ukuran Rumah/Kantor
                </label>
                <select
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                >
                  <option value="">Pilih ukuran...</option>
                  <option value="Studio/1BR (< 50m²)">Studio/1BR (&lt; 50m²)</option>
                  <option value="2BR (50-80m²)">2BR (50-80m²)</option>
                  <option value="3BR (80-120m²)">3BR (80-120m²)</option>
                  <option value="4BR+ (> 120m²)">4BR+ (&gt; 120m²)</option>
                  <option value="Office (custom)">Office (custom)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alamat Lengkap
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows={2}
                  placeholder="Masukkan alamat lengkap..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Waktu Preferensi
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                  >
                    <option value="">Pilih waktu...</option>
                    <option value="08:00">08:00</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:00">14:00</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nama Anda"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor HP
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="08xx-xxxx-xxxx"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/25"
              >
                <Send className="w-5 h-5" />
                Book Sekarang
              </button>
            </form>
          </div>

          {/* WhatsApp Alternative */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                  <MessageCircle className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-secondary">
                    Atau Book via WhatsApp
                  </h3>
                  <p className="text-gray-600">Lebih cepat dan personal</p>
                </div>
              </div>
              <a
                href="https://wa.me/62812SPARKLE"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all w-full"
              >
                <Phone className="w-5 h-5" />
                0812-SPARKLE
              </a>
            </div>

            {/* Quick Info */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h4 className="font-heading text-lg font-semibold text-secondary mb-4">
                Info Penting
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>Booking minimal 1 hari sebelumnya</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>Same-day booking tergantung availability</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>Reschedule gratis dengan notice 24 jam</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>Pembayaran setelah selesai</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
