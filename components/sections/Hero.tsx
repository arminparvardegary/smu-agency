import React from 'react'
import Button from '@/components/ui/Button'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-midnight via-gulf-blue to-light-navy text-eggshell py-24 px-6 md:py-32">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 text-sand">
          Strategic Vision Unleashed
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
          Transforming businesses through innovative digital strategies and cutting-edge solutions. We turn your vision into reality.
        </p>
        <div className="flex gap-6 justify-center flex-wrap">
          <Button variant="primary" size="lg">
            Start Your Journey
          </Button>
          <Button variant="outline" size="lg">
            Explore Our Work
          </Button>
        </div>
      </div>
    </section>
  )
}
