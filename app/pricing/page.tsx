import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Section from '@/components/ui/Section'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function Pricing() {
  return (
    <main className="bg-eggshell">
      <Header />

      <Section className="bg-gradient-to-br from-midnight via-gulf-blue to-light-navy text-eggshell">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold font-heading text-sand mb-6">
            Transparent Pricing
          </h1>
          <p className="text-xl leading-relaxed opacity-95">
            No hidden fees. No surprises. Just honest pricing that reflects the value we deliver.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <Card>
            <div className="mb-6">
              <h2 className="text-2xl font-bold font-heading text-midnight mb-2">
                Discovery Package
              </h2>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold font-heading text-sand">$5,000</span>
                <span className="text-light-navy">fixed price</span>
              </div>
              <p className="text-light-navy leading-relaxed">
                Perfect for businesses ready to explore their options and validate their digital strategy before committing to full implementation.
              </p>
            </div>
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">2-week strategic discovery</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Market and competitor analysis</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">User research and personas</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Strategic roadmap</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Detailed project proposal</span>
              </div>
            </div>
            <Button variant="outline" size="md">
              Get Started
            </Button>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-2xl font-bold font-heading text-midnight mb-2">
                Standard Project
              </h2>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold font-heading text-sand">$25,000</span>
                <span className="text-light-navy">starting at</span>
              </div>
              <p className="text-light-navy leading-relaxed">
                Comprehensive project delivery using the Velocity Protocol. Ideal for businesses ready to execute on a defined scope.
              </p>
            </div>
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Full Velocity Protocol process</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Custom design and development</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Quality assurance and testing</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Launch support</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">30 days post-launch support</span>
              </div>
            </div>
            <Button variant="primary" size="md">
              Schedule Consultation
            </Button>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-2xl font-bold font-heading text-midnight mb-2">
                Enterprise Partnership
              </h2>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold font-heading text-sand">Custom</span>
              </div>
              <p className="text-light-navy leading-relaxed">
                Long-term partnership with dedicated resources, continuous optimization, and strategic guidance for enterprise clients.
              </p>
            </div>
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Dedicated team allocation</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Strategic advisory services</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Continuous optimization</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Priority support</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Flexible monthly retainer</span>
              </div>
            </div>
            <Button variant="outline" size="md">
              Contact Us
            </Button>
          </Card>
        </div>
      </Section>

      <Section className="bg-eggshell">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold font-heading text-midnight mb-8 text-center">
            Our Pricing Philosophy
          </h2>
          <div className="space-y-6 text-lg text-light-navy leading-relaxed">
            <p>
              We believe in radical transparency. Unlike agencies that provide vague estimates and surprise you with change orders, we clearly define scope, deliverables, and costs upfront.
            </p>
            <p>
              Our pricing reflects the value we deliver, not arbitrary hourly rates. Every project includes strategic thinking, design excellence, technical expertise, and ongoing support to ensure your success.
            </p>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold font-heading text-midnight mb-4">
                What Affects Project Cost?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-sand font-bold">•</span>
                  <span>Scope complexity and number of features</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sand font-bold">•</span>
                  <span>Design customization and brand development needs</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sand font-bold">•</span>
                  <span>Technical requirements and integrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sand font-bold">•</span>
                  <span>Timeline and resource allocation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sand font-bold">•</span>
                  <span>Ongoing support and optimization requirements</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-gradient-to-br from-midnight via-gulf-blue to-light-navy text-eggshell">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-sand mb-6">
            Ready to Discuss Your Project?
          </h2>
          <p className="text-xl mb-10 leading-relaxed opacity-95">
            Schedule a free consultation and we will provide a detailed proposal tailored to your needs and budget.
          </p>
          <Button variant="primary" size="lg">
            Schedule Free Consultation
          </Button>
        </div>
      </Section>

      <Footer />
    </main>
  )
}
