import React from 'react'
import Button from './ui/Button'
import { ArrowRightIcon } from './icons/Icons'

export default function Hero() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden bg-white">
      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Content */}
          <div className="space-y-8">
            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-midnight leading-tight">
              Exceptional at building brands.
              <br />
              <span className="text-sand">Our clients can prove it.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl leading-relaxed">
              We partner with ambitious companies to create marketing strategies
              that drive measurable growth and lasting impact.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="primary" size="lg" className="group">
                <span>Explore Services</span>
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group">
                <span>View Case Studies</span>
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-24 border-t border-gray-200 mt-24">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-midnight font-heading">200+</div>
              <div className="text-sm text-gray-600 font-medium">Successful Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-midnight font-heading">95%</div>
              <div className="text-sm text-gray-600 font-medium">Client Retention</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-midnight font-heading">15+</div>
              <div className="text-sm text-gray-600 font-medium">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-midnight font-heading">50+</div>
              <div className="text-sm text-gray-600 font-medium">Team Members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
