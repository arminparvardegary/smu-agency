import React from 'react'

export default function GrowthVisual() {
  return (
    <section className="py-24 md:py-32 bg-white border-t border-gray-200">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Headline */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight font-heading mb-6">
              Start small and scale
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              We meet you where you are and grow with you. Our flexible approach 
              adapts to your needs, budget, and ambitions.
            </p>
          </div>

          {/* Visual Growth Steps */}
          <div className="relative">
            {/* Growth Bars Visualization */}
            <div className="grid grid-cols-3 gap-8 items-end mb-12">
              {/* Step 1 */}
              <div className="space-y-6">
                <div className="bg-sand h-32 flex items-center justify-center transition-all duration-300 hover:h-36">
                  <span className="text-6xl font-bold text-midnight font-heading">1</span>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-midnight font-heading">
                    Foundation
                  </h3>
                  <p className="text-gray-600">
                    Essential brand strategy and core marketing channels
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="space-y-6">
                <div className="bg-sand h-48 flex items-center justify-center transition-all duration-300 hover:h-52">
                  <span className="text-6xl font-bold text-midnight font-heading">2</span>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-midnight font-heading">
                    Expansion
                  </h3>
                  <p className="text-gray-600">
                    Multi-channel campaigns with advanced analytics
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="space-y-6">
                <div className="bg-midnight h-64 flex items-center justify-center transition-all duration-300 hover:h-72">
                  <span className="text-6xl font-bold text-sand font-heading">3</span>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-midnight font-heading">
                    Enterprise
                  </h3>
                  <p className="text-gray-600">
                    Full-scale marketing operations with dedicated team
                  </p>
                </div>
              </div>
            </div>

            {/* Growth Arrow Indicator */}
            <div className="relative h-1 bg-gray-200">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex items-center justify-end pr-4">
                <svg className="w-8 h-8 text-midnight" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <p className="text-lg text-gray-700 mb-6">
              Not sure where to start? Let&apos;s discuss your goals.
            </p>
            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-midnight border-2 border-midnight rounded-lg hover:bg-midnight hover:text-white transition-all duration-300">
              Schedule a Discovery Call
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
