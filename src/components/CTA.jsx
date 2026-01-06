import { Calendar, MessageCircle, ShieldCheck, Tag, Award, Sparkles } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-secondary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/20 rounded-full" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white/20 rounded-full" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white/20 rounded-full" />

        {/* Sparkle decorations */}
        <Sparkles className="absolute top-20 right-20 w-8 h-8 text-white/10" />
        <Sparkles className="absolute bottom-32 left-32 w-6 h-6 text-white/10" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          {/* Promo Badge */}
          <div className="inline-flex items-center gap-2 bg-accent text-white px-6 py-2 rounded-full mb-8 animate-pulse">
            <Tag className="w-4 h-4" />
            <span className="font-semibold">First Booking: Diskon 25% dengan kode FIRSTCLEAN</span>
          </div>

          {/* Headline */}
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Siap Rumah Bersih Tanpa Ribet?
          </h2>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-primary px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-lg"
            >
              <Calendar className="w-5 h-5" />
              Booking Sekarang
            </a>
            <a
              href="https://wa.me/62812SPARKLE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Kami
            </a>
          </div>

          {/* Trust Elements */}
          <div className="flex flex-wrap justify-center gap-6 text-white/80">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              <span>Garansi kepuasan 100%</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Staff terverifikasi</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5" />
              <span>Harga transparan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
