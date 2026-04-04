import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-deep-space via-royal-violet/20 to-deep-space" />
        <div className="absolute inset-0 bg-[url('/stars.svg')] opacity-30" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-cinzel text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text gold-gradient animate-shimmer">
            NUMEN OpenCode
          </h1>
          <p className="text-xl md:text-2xl text-star-white/80 mb-4 font-light">
            Зірки говорять. Ти — слухаєш.
          </p>
          <p className="text-lg text-star-white/60 mb-12 max-w-2xl mx-auto">
            Перша українська езотерична платформа нового покоління.
            Натальна карта, нумерологія, Таро та AI-консультант ARKANA.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/onboarding"
              className="glass-button px-8 py-4 text-celestial-gold font-semibold hover:shadow-glow transition-all"
            >
              Почати подорож
            </Link>
            <Link
              href="/dashboard"
              className="glass-button px-8 py-4 text-star-white font-semibold hover:shadow-glow-violet transition-all"
            >
              Демо
            </Link>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-deep-space to-transparent" />
      </section>

      {/* Features Preview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-cinzel text-3xl md:text-4xl text-center mb-16 text-celestial-gold">
            Що чекає на тебе
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🌙',
                title: 'Натальна карта',
                description: 'Точний астрологічний розрахунок через Swiss Ephemeris',
              },
              {
                icon: '🔢',
                title: 'Нумерологія',
                description: 'Квадрат Піфагора та Матриця Долі',
              },
              {
                icon: '🎴',
                title: 'Таро',
                description: 'Розклади з AI-інтерпретацією',
              },
              {
                icon: '🤖',
                title: 'ARKANA',
                description: 'Живий AI-консультант на базі Claude',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 hover:shadow-glow transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-cinzel text-xl text-celestial-gold mb-2">
                  {feature.title}
                </h3>
                <p className="text-star-white/70 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
