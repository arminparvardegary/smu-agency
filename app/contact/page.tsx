import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'

export default function Contact() {
  return (
    <main className="bg-eggshell">
      <Header />

      <Section className="bg-gradient-to-br from-midnight via-gulf-blue to-light-navy text-eggshell">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold font-heading text-sand mb-6">
            Let Us Talk
          </h1>
          <p className="text-xl leading-relaxed opacity-95">
            Ready to transform your business? Schedule a free consultation and discover how we can help you achieve your goals.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold font-heading text-midnight mb-6">
              Send Us a Message
            </h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-midnight mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border-2 border-light-navy/20 rounded-lg focus:border-sand focus:outline-none transition-colors"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-midnight mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border-2 border-light-navy/20 rounded-lg focus:border-sand focus:outline-none transition-colors"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-midnight mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3 border-2 border-light-navy/20 rounded-lg focus:border-sand focus:outline-none transition-colors"
                  placeholder="Your Company"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-midnight mb-2">
                  Service Interest
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 border-2 border-light-navy/20 rounded-lg focus:border-sand focus:outline-none transition-colors"
                >
                  <option value="">Select a service</option>
                  <option value="strategy">Digital Strategy & Consulting</option>
                  <option value="branding">Brand Development</option>
                  <option value="development">Web & Mobile Development</option>
                  <option value="design">UX/UI Design</option>
                  <option value="marketing">Digital Marketing</option>
                  <option value="support">Ongoing Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-midnight mb-2">
                  Estimated Budget
                </label>
                <select
                  id="budget"
                  name="budget"
                  className="w-full px-4 py-3 border-2 border-light-navy/20 rounded-lg focus:border-sand focus:outline-none transition-colors"
                >
                  <option value="">Select a range</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k+">$100,000+</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-midnight mb-2">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-light-navy/20 rounded-lg focus:border-sand focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project, goals, and timeline..."
                />
              </div>

              <Button variant="primary" size="lg">
                Send Message
              </Button>
            </form>
          </div>

          <div>
            <h2 className="text-3xl font-bold font-heading text-midnight mb-6">
              Get in Touch
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold font-heading text-midnight mb-3">
                  Dubai Office
                </h3>
                <p className="text-light-navy leading-relaxed">
                  Business Bay<br />
                  Dubai, United Arab Emirates
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold font-heading text-midnight mb-3">
                  Contact Information
                </h3>
                <div className="space-y-2 text-light-navy">
                  <p>Email: hello@smu.ae</p>
                  <p>Phone: +971 4 XXX XXXX</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold font-heading text-midnight mb-3">
                  Business Hours
                </h3>
                <div className="space-y-2 text-light-navy">
                  <p>Sunday - Thursday: 9:00 AM - 6:00 PM</p>
                  <p>Friday - Saturday: Closed</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold font-heading text-midnight mb-3">
                  What Happens Next?
                </h3>
                <div className="space-y-4 text-light-navy">
                  <div className="flex gap-3">
                    <span className="text-sand font-bold">1.</span>
                    <span>We review your inquiry within 24 hours</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-sand font-bold">2.</span>
                    <span>Schedule a free 30-minute discovery call</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-sand font-bold">3.</span>
                    <span>Receive a detailed proposal within 5 business days</span>
                  </div>
                </div>
              </div>

              <div className="bg-sand/10 rounded-xl p-6">
                <h3 className="text-xl font-bold font-heading text-midnight mb-3">
                  Prefer a Quick Call?
                </h3>
                <p className="text-light-navy mb-4">
                  Schedule a 15-minute discovery call at a time that works for you.
                </p>
                <Button variant="outline" size="sm">
                  Schedule a Call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  )
}
