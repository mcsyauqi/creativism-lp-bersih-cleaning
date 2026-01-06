import { useState } from 'react'
import { ChevronLeft, ChevronRight, ArrowLeftRight } from 'lucide-react'

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)

  const transformations = [
    {
      id: 1,
      title: 'Kitchen Transformation',
      service: 'Deep Cleaning',
      before: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    },
    {
      id: 2,
      title: 'Bathroom Refresh',
      service: 'Regular Cleaning',
      before: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80',
    },
    {
      id: 3,
      title: 'Living Room Revival',
      service: 'Move Out Cleaning',
      before: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    },
    {
      id: 4,
      title: 'Office Makeover',
      service: 'Office Cleaning',
      before: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
    },
  ]

  const handleSliderChange = (e) => {
    setSliderPosition(e.target.value)
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.min(Math.max(percentage, 0), 100))
  }

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % transformations.length)
    setSliderPosition(50)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + transformations.length) % transformations.length)
    setSliderPosition(50)
  }

  const activeTransform = transformations[activeIndex]

  return (
    <section id="hasil" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Hasil Kerja <span className="text-primary">Kami</span>
          </h2>
          <p className="text-lg text-gray-600">
            Transformasi yang bisa Anda lihat
          </p>
        </div>

        {/* Before/After Slider */}
        <div className="max-w-4xl mx-auto">
          <div
            className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/10] cursor-col-resize select-none"
            onMouseMove={handleMouseMove}
          >
            {/* After Image (Background) */}
            <img
              src={activeTransform.after}
              alt={`${activeTransform.title} - After`}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Before Image (Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={activeTransform.before}
                alt={`${activeTransform.title} - Before`}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ width: `${100 / (sliderPosition / 100)}%`, maxWidth: 'none' }}
              />
            </div>

            {/* Slider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
                <ArrowLeftRight className="w-6 h-6 text-primary" />
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-secondary/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
              Before
            </div>
            <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
              After
            </div>

            {/* Slider Input (hidden but functional) */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize"
            />
          </div>

          {/* Info & Navigation */}
          <div className="flex items-center justify-between mt-6">
            <div>
              <h3 className="font-heading text-xl font-semibold text-secondary">
                {activeTransform.title}
              </h3>
              <p className="text-primary font-medium">{activeTransform.service}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                className="w-12 h-12 bg-white hover:bg-primary hover:text-white rounded-full flex items-center justify-center border border-gray-200 transition-all shadow-sm"
                aria-label="Previous transformation"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-gray-500 font-medium">
                {activeIndex + 1} / {transformations.length}
              </span>
              <button
                onClick={nextSlide}
                className="w-12 h-12 bg-white hover:bg-primary hover:text-white rounded-full flex items-center justify-center border border-gray-200 transition-all shadow-sm"
                aria-label="Next transformation"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-6 overflow-x-auto pb-2">
            {transformations.map((transform, index) => (
              <button
                key={transform.id}
                onClick={() => {
                  setActiveIndex(index)
                  setSliderPosition(50)
                }}
                className={`relative shrink-0 w-24 h-16 rounded-xl overflow-hidden transition-all ${
                  index === activeIndex ? 'ring-3 ring-primary' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={transform.after}
                  alt={transform.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
