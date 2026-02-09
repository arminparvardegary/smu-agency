import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Section from '@/components/ui/Section'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function Services() {
  return (
    <main className="bg-eggshell">
      <Header />

      <Section className="bg-gradient-to-br from-midnight via-gulf-blue to-light-navy text-eggshell">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold font-heading text-sand mb-6">
            Our Services
          </h1>
          <p className="text-xl leading-relaxed opacity-95">
            Comprehensive digital solutions designed to transform your business and deliver measurable results.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Card>
            <div className="mb-6">
              <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                Digital Strategy & Consulting
              </h2>
              <p className="text-lg text-light-navy leading-relaxed mb-6">
                Transform your business with data-driven strategies that align with your goals and maximize ROI. We help you navigate digital transformation with clarity and confidence.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Market research and competitive analysis</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Digital transformation roadmaps</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Technology stack recommendations</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Growth strategy and optimization</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                Brand Development
              </h2>
              <p className="text-lg text-light-navy leading-relaxed mb-6">
                Build a powerful brand identity that resonates with your audience and stands out in the market. We create brands that connect emotionally and drive business growth.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Brand strategy and positioning</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Visual identity and logo design</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Brand guidelines and systems</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Messaging and content strategy</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                Web & Mobile Development
              </h2>
              <p className="text-lg text-light-navy leading-relaxed mb-6">
                Build scalable, high-performance applications that deliver exceptional user experiences. Our engineering team uses modern technologies to create solutions that grow with your business.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Custom web application development</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Native and cross-platform mobile apps</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">E-commerce platforms</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Progressive web applications</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                UX/UI Design
              </h2>
              <p className="text-lg text-light-navy leading-relaxed mb-6">
                Create intuitive, engaging experiences that users love. Our design team combines research, creativity, and best practices to design products that work beautifully.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">User research and testing</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Information architecture</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Interactive prototyping</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Design systems and UI kits</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                Digital Marketing
              </h2>
              <p className="text-lg text-light-navy leading-relaxed mb-6">
                Drive growth with data-driven marketing strategies that reach your target audience and convert. We combine creativity with analytics to deliver measurable results.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">SEO and content marketing</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Paid advertising campaigns</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Social media strategy</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Email marketing automation</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Card>

          <Card>
            <div className="mb-6">
              <h2 className="text-3xl font-bold font-heading text-midnight mb-4">
                Ongoing Support & Optimization
              </h2>
              <p className="text-lg text-light-navy leading-relaxed mb-6">
                Keep your digital products performing at their best. Our support team provides maintenance, updates, and continuous optimization to ensure long-term success.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Technical support and maintenance</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Performance monitoring</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">A/B testing and optimization</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-sand font-bold">✓</span>
                <span className="text-light-navy">Feature enhancements</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Card>
        </div>
      </Section>

      <Section className="bg-eggshell">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-midnight mb-6">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl text-light-navy mb-10 leading-relaxed">
            Schedule a free consultation and we will help you identify the right solutions for your business goals.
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
