import React from 'react'
import { ArrowRightIcon } from './icons/Icons'

const caseStudies = [
  {
    client: 'TechStart Inc.',
    industry: 'SaaS',
    challenge: 'Launch a new B2B SaaS product in a competitive market',
    result: '300% increase in qualified leads within 6 months',
    metrics: [
      { label: 'Lead Growth', value: '300%' },
      { label: 'Conversion Rate', value: '45%' },
      { label: 'ROI', value: '5.2x' }
    ]
  },
  {
    client: 'HealthCo',
    industry: 'Healthcare',
    challenge: 'Rebrand and reposition for digital-first audience',
    result: 'Successful brand transformation reaching 2M+ users',
    metrics: [
      { label: 'Brand Awareness', value: '+180%' },
      { label: 'User Acquisition', value: '2M+' },
      { label: 'Engagement', value: '+220%' }
    ]
  },
  {
    client: 'RetailHub',
    industry: 'E-commerce',
    challenge: 'Scale digital presence and improve customer retention',
    result: 'Doubled revenue while reducing acquisition costs by 40%',
    metrics: [
      { label: 'Revenue Growth', value: '+100%' },
      { label: 'CAC Reduction', value: '-40%' },
      { label: 'Retention', value: '85%' }
    ]
  }
]

export default function CaseStudies() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight font-heading mb-6">
            Client Success Stories
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Real results from real partnerships. See how we&apos;ve helped companies
            transform their brands and achieve measurable growth.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-eggshell p-8 lg:p-10 border border-gray-200 hover:border-sand transition-all duration-300 group"
            >
              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-sand uppercase tracking-wider">
                    {study.industry}
                  </div>
                  <h3 className="text-2xl font-bold text-midnight font-heading">
                    {study.client}
                  </h3>
                </div>

                {/* Challenge */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Challenge
                  </h4>
                  <p className="text-gray-700">
                    {study.challenge}
                  </p>
                </div>

                {/* Result */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Result
                  </h4>
                  <p className="text-gray-900 font-medium">
                    {study.result}
                  </p>
                </div>

                {/* Metrics */}
                <div className="pt-6 border-t border-gray-300">
                  <div className="grid grid-cols-3 gap-4">
                    {study.metrics.map((metric, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="text-2xl font-bold text-midnight font-heading">
                          {metric.value}
                        </div>
                        <div className="text-xs text-gray-600">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Read More Link */}
                <button className="inline-flex items-center gap-2 text-sand font-medium group-hover:gap-3 transition-all duration-300">
                  <span>Read Full Story</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-midnight text-white font-medium rounded-lg hover:bg-gulf-blue transition-colors duration-300 group">
            <span>View All Case Studies</span>
            <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}
