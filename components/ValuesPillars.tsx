import React from 'react'

export default function ValuesPillars() {
  const pillars = [
    {
      number: '01',
      title: 'Strategy First',
      description: 'Every successful campaign starts with a solid strategy. We dive deep into market research, competitive analysis, and audience insights before executing any tactical work.',
      icon: (
        <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
          <path d="M32 8L8 20L32 32L56 20L32 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 44L32 56L56 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 32L32 44L56 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      number: '02',
      title: 'Data-Driven Decisions',
      description: 'We let the numbers guide our approach. Through continuous testing, measurement, and optimization, we ensure every marketing dollar delivers maximum ROI.',
      icon: (
        <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
          <rect x="12" y="36" width="10" height="20" stroke="currentColor" strokeWidth="2"/>
          <rect x="27" y="24" width="10" height="32" stroke="currentColor" strokeWidth="2"/>
          <rect x="42" y="12" width="10" height="44" stroke="currentColor" strokeWidth="2"/>
          <path d="M8 8L56 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      number: '03',
      title: 'Transparent Partnership',
      description: 'No black boxes or hidden processes. We believe in open communication, clear reporting, and collaborative relationships that drive mutual success.',
      icon: (
        <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="2"/>
          <path d="M20 32L28 40L44 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ]

  return (
    <section className="py-24 md:py-32 bg-eggshell">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight font-heading mb-6">
              Our Approach
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Three core principles that guide everything we do
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {pillars.map((pillar, index) => (
              <div key={index} className="space-y-6">
                {/* Number Badge */}
                <div className="inline-block px-4 py-2 bg-sand text-midnight font-bold text-sm rounded-full">
                  {pillar.number}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 text-midnight">
                  {pillar.icon}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-midnight font-heading">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
