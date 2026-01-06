import { Check, Percent, CreditCard, Wallet, Building, Receipt } from 'lucide-react'

export default function Pricing() {
  const pricingTiers = [
    {
      size: 'Studio/1BR',
      area: '< 50m²',
      regular: 'Rp 150.000',
      deepClean: 'Rp 400.000',
    },
    {
      size: '2BR',
      area: '50-80m²',
      regular: 'Rp 200.000',
      deepClean: 'Rp 550.000',
      popular: true,
    },
    {
      size: '3BR',
      area: '80-120m²',
      regular: 'Rp 275.000',
      deepClean: 'Rp 700.000',
    },
    {
      size: '4BR+',
      area: '> 120m²',
      regular: 'Rp 350.000+',
      deepClean: 'Rp 900.000+',
    },
  ]

  const subscriptionDiscounts = [
    { frequency: 'Weekly', discount: '15% off', description: '4x per bulan', best: true },
    { frequency: 'Bi-weekly', discount: '10% off', description: '2x per bulan', best: false },
    { frequency: 'Monthly', discount: '5% off', description: '1x per bulan', best: false },
  ]

  const paymentMethods = [
    { icon: Wallet, name: 'Cash saat selesai' },
    { icon: CreditCard, name: 'Transfer bank' },
    { icon: Wallet, name: 'E-wallet (GoPay, OVO, Dana)' },
    { icon: Building, name: 'Corporate invoice (untuk B2B)' },
  ]

  return (
    <section id="harga" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Harga <span className="text-primary">Transparan</span>
          </h2>
          <p className="text-lg text-gray-600">
            No hidden fees, bayar sesuai yang Anda pesan
          </p>
        </div>

        {/* Pricing Table */}
        <div className="mb-16">
          <h3 className="font-heading text-xl font-semibold text-secondary mb-6 text-center">
            Home Cleaning by Size
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingTiers.map(({ size, area, regular, deepClean, popular }) => (
              <div
                key={size}
                className={`relative rounded-2xl p-6 transition-all ${
                  popular
                    ? 'bg-primary text-white shadow-xl ring-4 ring-primary/20 scale-105'
                    : 'bg-background border border-gray-100 hover:border-primary/30 hover:shadow-lg'
                }`}
              >
                {popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-white text-xs font-semibold px-4 py-1 rounded-full">
                      Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h4 className={`font-heading text-2xl font-bold ${popular ? 'text-white' : 'text-secondary'}`}>
                    {size}
                  </h4>
                  <p className={`text-sm ${popular ? 'text-white/80' : 'text-gray-500'}`}>{area}</p>
                </div>
                <div className="space-y-4">
                  <div className={`p-4 rounded-xl ${popular ? 'bg-white/10' : 'bg-white'}`}>
                    <p className={`text-sm font-medium mb-1 ${popular ? 'text-white/80' : 'text-gray-500'}`}>
                      Regular Cleaning
                    </p>
                    <p className={`font-heading text-xl font-bold ${popular ? 'text-white' : 'text-primary'}`}>
                      {regular}
                    </p>
                  </div>
                  <div className={`p-4 rounded-xl ${popular ? 'bg-white/10' : 'bg-white'}`}>
                    <p className={`text-sm font-medium mb-1 ${popular ? 'text-white/80' : 'text-gray-500'}`}>
                      Deep Clean
                    </p>
                    <p className={`font-heading text-xl font-bold ${popular ? 'text-white' : 'text-accent'}`}>
                      {deepClean}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            * Harga final tergantung kondisi aktual. Assessment gratis.
          </p>
        </div>

        {/* Subscription Discounts */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-primary/5 via-background to-accent/5 rounded-3xl p-8 lg:p-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Percent className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-secondary">
                Subscription Discount
              </h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {subscriptionDiscounts.map(({ frequency, discount, description, best }) => (
                <div
                  key={frequency}
                  className={`relative bg-white rounded-2xl p-6 text-center transition-all hover:shadow-lg ${
                    best ? 'ring-2 ring-accent shadow-lg' : 'border border-gray-100'
                  }`}
                >
                  {best && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-accent text-white text-xs font-semibold px-4 py-1 rounded-full">
                        Best Value
                      </span>
                    </div>
                  )}
                  <h4 className="font-heading text-lg font-semibold text-secondary mb-2">
                    {frequency}
                  </h4>
                  <p className="font-heading text-3xl font-bold text-primary mb-2">
                    {discount}
                  </p>
                  <p className="text-sm text-gray-500">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <h3 className="font-heading text-xl font-semibold text-secondary mb-6 text-center">
            Metode Pembayaran
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {paymentMethods.map(({ icon: Icon, name }) => (
              <div
                key={name}
                className="flex items-center gap-3 bg-background rounded-xl p-4 border border-gray-100"
              >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-gray-700 font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
