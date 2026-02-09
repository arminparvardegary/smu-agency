import Card from './ui/Card'

export default function About() {
  const values = [
    {
      title: 'Innovation',
      description: 'We stay ahead of trends, bringing cutting-edge solutions to every project.',
      icon: '💡'
    },
    {
      title: 'Excellence',
      description: 'Quality is non-negotiable. We deliver excellence in every detail.',
      icon: '⭐'
    },
    {
      title: 'Partnership',
      description: 'Your success is our success. We work together as trusted partners.',
      icon: '🤝'
    },
    {
      title: 'Results',
      description: 'Data-driven strategies that deliver measurable business outcomes.',
      icon: '📈'
    }
  ]

  return (
    <section className="section-padding bg-eggshell" id="about">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-sand/20 rounded-full">
              <span className="text-sm font-medium text-gulf-blue">About SMU Agency</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-midnight font-heading">
              Strategic Marketing Excellence Since 2008
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              We are a full-service marketing agency dedicated to helping businesses 
              grow through strategic planning, creative execution, and data-driven insights.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Our team of experts combines years of experience with innovative approaches 
              to deliver marketing solutions that drive real business results. From brand 
              strategy to digital campaigns, we partner with you every step of the way.
            </p>

            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-sand rounded-full" />
                <span className="text-gray-700">15+ Years of Industry Experience</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-sand rounded-full" />
                <span className="text-gray-700">Award-Winning Creative Team</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-sand rounded-full" />
                <span className="text-gray-700">Proven Track Record of Success</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-midnight font-heading mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
