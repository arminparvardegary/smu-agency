import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'

export default function Methodology() {
  return (
    <main className="bg-eggshell">
      <Header />

      <Section className="bg-gradient-to-br from-midnight via-gulf-blue to-light-navy text-eggshell">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold font-heading text-sand mb-6">
            The Velocity Protocol
          </h1>
          <p className="text-xl leading-relaxed opacity-95">
            Our proprietary 4-phase framework that accelerates business transformation while maintaining precision and quality at every step.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20">
            <div className="flex items-start gap-6 mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-sand rounded-xl flex items-center justify-center">
                <span className="text-3xl font-bold font-heading text-midnight">1</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                  Discovery & Strategy
                </h2>
                <p className="text-lg text-light-navy leading-relaxed mb-4">
                  We begin by deeply understanding your business, audience, and competitive landscape. Through comprehensive research and stakeholder interviews, we identify opportunities and define clear success metrics.
                </p>
                <ul className="space-y-2 text-light-navy">
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Market and competitor analysis</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>User research and persona development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Strategic roadmap creation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>KPI definition and success criteria</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <div className="flex items-start gap-6 mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-sand rounded-xl flex items-center justify-center">
                <span className="text-3xl font-bold font-heading text-midnight">2</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                  Design & Prototyping
                </h2>
                <p className="text-lg text-light-navy leading-relaxed mb-4">
                  We transform strategy into tangible design solutions. Our iterative approach ensures every design decision is validated before development begins, reducing risk and accelerating time-to-market.
                </p>
                <ul className="space-y-2 text-light-navy">
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Information architecture and user flows</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Wireframing and interactive prototypes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Visual design and brand integration</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Usability testing and refinement</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <div className="flex items-start gap-6 mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-sand rounded-xl flex items-center justify-center">
                <span className="text-3xl font-bold font-heading text-midnight">3</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                  Development & Integration
                </h2>
                <p className="text-lg text-light-navy leading-relaxed mb-4">
                  Our engineering team builds scalable, performant solutions using modern technologies. We maintain code quality through rigorous testing and continuous integration practices.
                </p>
                <ul className="space-y-2 text-light-navy">
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Agile development sprints</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Automated testing and quality assurance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>System integration and API development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Performance optimization</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <div className="flex items-start gap-6 mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-sand rounded-xl flex items-center justify-center">
                <span className="text-3xl font-bold font-heading text-midnight">4</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                  Launch & Optimization
                </h2>
                <p className="text-lg text-light-navy leading-relaxed mb-4">
                  We do not just launch and leave. Our continuous optimization approach ensures your solution evolves with user needs and market dynamics, delivering sustained value over time.
                </p>
                <ul className="space-y-2 text-light-navy">
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Staged rollout and deployment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Analytics implementation and monitoring</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>A/B testing and data-driven optimization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-sand font-bold">•</span>
                    <span>Ongoing support and evolution</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-gradient-to-br from-midnight via-gulf-blue to-light-navy text-eggshell">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-sand mb-6">
            Ready to Experience the Velocity Protocol?
          </h2>
          <p className="text-xl mb-10 leading-relaxed opacity-95">
            Let us show you how our proven methodology can accelerate your business transformation.
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <Button variant="primary" size="lg">
              Schedule a Consultation
            </Button>
            <Button variant="outline" size="lg">
              View Case Studies
            </Button>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  )
}
