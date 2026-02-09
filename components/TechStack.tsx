import React from 'react'

const technologies = {
  'Marketing Platforms': [
    'HubSpot',
    'Salesforce',
    'Marketo',
    'Mailchimp'
  ],
  'Analytics & Data': [
    'Google Analytics',
    'Mixpanel',
    'Segment',
    'Looker'
  ],
  'Design & Creative': [
    'Adobe Creative Suite',
    'Figma',
    'Sketch',
    'After Effects'
  ],
  'Social & Content': [
    'Hootsuite',
    'Buffer',
    'Canva',
    'WordPress'
  ]
}

export default function TechStack() {
  return (
    <section className="py-24 md:py-32 bg-eggshell">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight font-heading mb-6">
            Tools & Technologies
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            We leverage industry-leading platforms and tools to deliver
            exceptional results for our clients.
          </p>
        </div>

        {/* Tech Categories */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {Object.entries(technologies).map(([category, tools]) => (
            <div key={category} className="space-y-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                {category}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {tools.map((tool) => (
                  <div
                    key={tool}
                    className="bg-white p-4 border border-gray-200 hover:border-sand transition-colors duration-300"
                  >
                    <span className="text-gray-900 font-medium">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-20 pt-12 border-t border-gray-300">
          <p className="text-gray-600 text-center max-w-3xl mx-auto">
            Technology choices are tailored to each project&apos;s unique requirements.
            We stay platform-agnostic and choose the best tools for your specific needs.
          </p>
        </div>
      </div>
    </section>
  )
}
