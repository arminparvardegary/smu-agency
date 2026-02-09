import Button from './ui/Button'
import { ArrowRightIcon } from './icons/Icons'

export default function CTA() {
  return (
    <section className="py-24 md:py-32 bg-midnight">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white">
              Ready to elevate your brand?
            </h2>

            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              Let&apos;s discuss how our strategic marketing solutions can drive
              your business growth and deliver measurable results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="secondary" size="lg" className="group">
                <span>Schedule Consultation</span>
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white border-2 border-white/20 rounded-lg hover:border-white/40 hover:bg-white/5 transition-all duration-300 group">
                <span>View Portfolio</span>
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
