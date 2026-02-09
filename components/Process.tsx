import React from 'react'
import { CheckIcon } from './icons/Icons'

const processSteps = [
  {
    phase: '01',
    title: 'Discovery & Research',
    description: 'We dive deep into your business, market, and audience to understand your unique challenges and opportunities.',
    deliverables: ['Market Analysis', 'Competitor Research', 'Audience Profiling', 'Strategic Roadmap']
  },
  {
    phase: '02',
    title: 'Strategy Development',
    description: 'Based on our research, we craft a comprehensive marketing strategy aligned with your business objectives.',
    deliverables: ['Brand Positioning', 'Marketing Plan', 'Channel Strategy', 'KPI Framework']
  },
  {
    phase: '03',
    title: 'Creative Execution',
    description: 'Our creative team brings your strategy to life with compelling designs and engaging content.',
    deliverables: ['Brand Identity', 'Content Creation', 'Campaign Assets', 'Website Design']
  },
  {
    phase: '04',
    title: 'Launch & Optimize',
    description: 'We launch your campaigns and continuously optimize based on real-time data and performance metrics.',
    deliverables: ['Campaign Launch', 'A/B Testing', 'Performance Tracking', 'Ongoing Optimization']
  }
]

export default function Process() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight font-heading mb-6">
            Our Process
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            A proven methodology that transforms ambitious ideas into market-leading brands.
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-16 md:space-y-24">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="grid md:grid-cols-12 gap-8 md:gap-12 items-start"
            >
              {/* Phase Number */}
              <div className="md:col-span-2">
                <div className="text-6xl md:text-7xl font-bold text-sand font-heading opacity-50">
                  {step.phase}
                </div>
              </div>

              {/* Content */}
              <div className="md:col-span-10 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-3xl md:text-4xl font-bold text-midnight font-heading">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="pt-4">
                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                    Key Deliverables
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {step.deliverables.map((deliverable, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckIcon className="w-5 h-5 text-sand flex-shrink-0" />
                        <span className="text-gray-700">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
