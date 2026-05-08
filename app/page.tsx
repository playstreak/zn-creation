export default function ZNCreationLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-black to-yellow-700/20"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                100+ Successful Meta Ads Projects Completed
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                Scale Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
                  Business With
                </span>
                Meta Ads
              </h1>

              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
                ZN Creation helps businesses, students, startups, and brands generate high-quality leads, increase sales, and grow faster using powerful Meta Ads strategies.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/919999999999"
                  className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:scale-105 transition-all duration-300 text-black font-semibold px-8 py-4 rounded-2xl text-center shadow-2xl"
                >
                  Get Free Consultation
                </a>

                <a
                  href="#services"
                  className="border border-white/20 hover:bg-white/10 transition-all duration-300 px-8 py-4 rounded-2xl text-center"
                >
                  Explore Services
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 max-w-lg">
                <div>
                  <h3 className="text-3xl font-bold text-yellow-400">100+</h3>
                  <p className="text-gray-400 text-sm">Projects Completed</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-yellow-400">24/7</h3>
                  <p className="text-gray-400 text-sm">Support</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-yellow-400">ROI</h3>
                  <p className="text-gray-400 text-sm">Focused Campaigns</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-yellow-400/20 to-yellow-600/10 border border-yellow-400/20 rounded-2xl p-6">
                    <h3 className="text-2xl font-bold mb-2">ZN Creation</h3>
                    <p className="text-gray-300">
                      Premium Meta Ads Agency For Fast Business Growth
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                      <h4 className="font-semibold mb-2">Lead Generation</h4>
                      <p className="text-sm text-gray-400">High quality leads for your business</p>
                    </div>

                    <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                      <h4 className="font-semibold mb-2">Sales Campaigns</h4>
                      <p className="text-sm text-gray-400">Boost conversions & online sales</p>
                    </div>

                    <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                      <h4 className="font-semibold mb-2">Retargeting</h4>
                      <p className="text-sm text-gray-400">Reconnect with potential customers</p>
                    </div>

                    <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                      <h4 className="font-semibold mb-2">Traffic Ads</h4>
                      <p className="text-sm text-gray-400">Drive traffic to your website</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-yellow-400 font-semibold tracking-wider uppercase mb-4">
              Our Services
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Meta Ads Services That Grow Brands
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              We create high-converting Meta Ads campaigns designed to generate leads, sales, traffic, and brand awareness.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Lead Generation Ads',
                desc: 'Generate quality leads directly from Facebook & Instagram.'
              },
              {
                title: 'Engagement Campaigns',
                desc: 'Increase likes, followers, comments, and brand interaction.'
              },
              {
                title: 'Traffic Ads',
                desc: 'Drive targeted visitors to your website or landing page.'
              },
              {
                title: 'Sales Campaigns',
                desc: 'Boost online sales and maximize return on investment.'
              },
              {
                title: 'Audience Retargeting',
                desc: 'Reconnect with users who already showed interest.'
              },
              {
                title: 'Custom Meta Strategy',
                desc: 'Tailored Meta Ads strategies for every business type.'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-black border border-white/10 rounded-3xl p-8 hover:border-yellow-400/40 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 mb-6"></div>

                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Section */}
      <section className="py-24 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-white/10 rounded-[40px] p-10 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-yellow-400 font-semibold uppercase tracking-wider mb-4">
                  Who We Help
                </p>

                <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                  Perfect For Every Growing Brand
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed">
                  Whether you are a student starting a business, a startup founder, or an established business owner — ZN Creation helps you grow with smart Meta Ads.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  'Students & Freelancers',
                  'Business Owners',
                  'Startups & Brands',
                  'Local Businesses',
                  'E-commerce Stores',
                  'Coaches & Agencies'
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5"
                  >
                    <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-[40px] p-12 lg:p-20 text-black shadow-2xl">
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Ready To Grow Your Business?
            </h2>

            <p className="text-lg lg:text-xl mb-10 max-w-2xl mx-auto opacity-90">
              Start your Meta Ads journey today and get more leads, traffic, engagement, and sales with ZN Creation.
            </p>

            <a
              href="https://wa.me/919999999999"
              className="inline-flex items-center justify-center bg-black text-white px-10 py-5 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300"
            >
              Chat On WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">ZN Creation</h3>
            <p className="text-gray-400 mt-2">
              Luxury Meta Ads Agency For Modern Brands
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://wa.me/919999999999"
              className="border border-white/10 hover:border-yellow-400 px-6 py-3 rounded-xl transition-all duration-300"
            >
              WhatsApp
            </a>

            <a
              href="#services"
              className="border border-white/10 hover:border-yellow-400 px-6 py-3 rounded-xl transition-all duration-300"
            >
              Services
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
