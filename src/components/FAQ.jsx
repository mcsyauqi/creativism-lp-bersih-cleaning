import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'Apakah saya harus di rumah saat cleaning?',
      answer: 'Tidak wajib. Banyak customer menitipkan kunci atau set access code. Kami bisa bersihkan saat Anda kerja dan rumah sudah bersih saat Anda pulang. Semua cleaner sudah background checked untuk peace of mind.',
    },
    {
      question: 'Apakah saya perlu sediakan peralatan cleaning?',
      answer: 'Tidak perlu. Cleaner kami datang dengan semua peralatan dan produk cleaning yang dibutuhkan - vacuum, mop, lap, hingga produk pembersih. Anda tinggal relax.',
    },
    {
      question: 'Bagaimana jika ada barang rusak saat cleaning?',
      answer: 'Kami punya asuransi untuk hal ini. Jika ada kerusakan yang disebabkan oleh cleaner kami, akan kami ganti. Laporkan dalam 24 jam dengan foto bukti.',
    },
    {
      question: 'Berapa lama sebelumnya harus booking?',
      answer: 'Idealnya minimal 1 hari sebelumnya. Untuk same-day booking, tergantung availability - coba WhatsApp kami untuk cek.',
    },
    {
      question: 'Apakah ada kontrak untuk langganan?',
      answer: 'Tidak ada kontrak mengikat. Langganan bisa di-cancel atau pause kapan saja dengan notice 24 jam. No strings attached.',
    },
  ]

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Pertanyaan <span className="text-primary">Umum</span>
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-background rounded-2xl border transition-all ${
                openIndex === index ? 'border-primary/30 shadow-lg' : 'border-gray-100'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    openIndex === index ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                  }`}>
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <span className="font-heading text-lg font-semibold text-secondary pr-4">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180 text-primary' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 pl-20">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 text-center bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-8">
          <p className="text-gray-600 mb-4">Masih punya pertanyaan?</p>
          <a
            href="https://wa.me/62812SPARKLE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-semibold transition-all"
          >
            Chat dengan Kami
          </a>
        </div>
      </div>
    </section>
  )
}
