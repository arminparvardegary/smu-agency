import React from 'react'

export default function WhyWorkWithUs() {
  const benefits = [
    {
      number: '1',
      title: 'Proven Track Record',
      description: 'Over 200 successful projects and a 95% client retention rate speak to our ability to deliver consistent results across industries.',
      highlights: ['200+ Projects Completed', '95% Client Retention', '15+ Years in Business']
    },
    {
      number: '2',
      title: 'Full-Service Capabilities',
      description: 'From strategy to execution, we handle every aspect of your marketing needs under one roof, ensuring seamless integration and consistent messaging.',
      highlights: ['End-to-End Solutions', 'Dedicated Team', 'Integrated Approach']
    },
    {
      number: '3',
      title: 'Measurable Results',
      description: 'We are obsessed with performance metrics and ROI. Every campaign is designed, tracked, and optimized for maximum business impact.',
      highlights: ['Data-Driven Insights', 'Clear KPI Tracking', 'Continuous Optimization']
    }
  ]

  return (
    <section className="py-24 md:py-32 bg-white border-t border-gray-200">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight font-heading mb-6">
              Why work with us?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
              We combine strategic thinking, creative excellence, and technical expertise 
              to deliver marketing solutions that drive real business growth.
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-12">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex flex-col md:flex-row gap-8 pb-12 border-b border-gray-200 last:border-b-0"
              >
                {/* Number */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-sand flex items-center justify-center">
                    <span className="text-4xl font-bold text-midnight font-heading">
                      {benefit.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-3xl md:text-4xl font-bold text-midnight font-heading">
                      {benefit.title}
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-3">
                    {benefit.highlights.map((highlight, idx) => (
                      <span 
                        key={idx}
                        className="inline-block px-4 py-2 bg-eggshell text-midnight text-sm font-medium border border-gray-200"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
