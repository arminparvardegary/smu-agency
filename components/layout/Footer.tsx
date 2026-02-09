export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Services: ['Brand Strategy', 'Digital Marketing', 'Creative Design', 'Analytics & Insights'],
    Company: ['About Us', 'Our Team', 'Careers', 'Contact'],
    Resources: ['Blog', 'Case Studies', 'Insights', 'FAQs'],
  }

  return (
    <footer className="bg-midnight text-white border-t border-white/10">
      <div className="container-custom">
        <div className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-heading">SMU Agency</h3>
              <p className="text-gray-400 leading-relaxed">
                Strategic marketing solutions that drive measurable growth and lasting impact.
              </p>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white/80 hover:text-white transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-gray-400">
              © {currentYear} SMU Agency. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
