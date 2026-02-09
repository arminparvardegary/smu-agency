import React from 'react'
import { StrategyIcon, MarketingIcon, DesignIcon, AnalyticsIcon, CheckIcon } from './icons/Icons'

const services = [
  {
    title: 'Brand Strategy',
    description: 'Develop comprehensive brand strategies that define your unique market position and drive sustainable growth through research-backed insights.',
    Icon: StrategyIcon,
    features: ['Market Research', 'Brand Positioning', 'Competitive Analysis', 'Strategy Roadmap']
  },
  {
    title: 'Digital Marketing',
    description: 'Execute data-driven digital campaigns across multiple channels to maximize reach, engagement, and conversion rates.',
    Icon: MarketingIcon,
    features: ['Social Media Management', 'SEO & SEM', 'Content Marketing', 'Email Campaigns']
  },
  {
    title: 'Creative Design',
    description: 'Create compelling visual identities and creative assets that resonate with your target audience and strengthen brand recognition.',
    Icon: DesignIcon,
    features: ['Brand Identity', 'UI/UX Design', 'Marketing Collateral', 'Video Production']
  },
  {
    title: 'Analytics & Insights',
    description: 'Transform data into actionable insights that inform strategic decisions, optimize performance, and drive measurable ROI.',
    Icon: AnalyticsIcon,
    features: ['Performance Tracking', 'Market Analytics', 'Customer Insights', 'ROI Optimization']
  }
]

export default function Services() {
  return (
    <section className="py-24 md:py-32 bg-eggshell" id="services">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight font-heading mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Comprehensive marketing solutions designed to elevate your brand
            and drive measurable business growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => {
            const Icon = service.Icon
            return (
              <div
                key={index}
                className="bg-white p-8 lg:p-10 border border-gray-200 hover:border-sand transition-colors duration-300"
              >
                <div className="space-y-6">
                  {/* Icon */}
                  <div className="w-16 h-16 text-midnight">
                    <Icon className="w-full h-full" />
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-midnight font-heading">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="pt-6">
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-700">
                          <CheckIcon className="w-5 h-5 text-sand flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
