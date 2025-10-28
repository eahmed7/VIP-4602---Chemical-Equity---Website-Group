import { Target, Users, Lightbulb, Globe, Heart, Eye } from 'lucide-react';

export function About() {
  return (
    <div className="bg-stone-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-900 via-stone-800 to-stone-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Mission</h1>
          <div className="w-24 h-1 bg-emerald-400 mx-auto mb-8"></div>
          <p className="text-2xl text-stone-200 leading-relaxed">
            To advance environmental sustainability through rigorous scientific research,
            AI-driven innovation, and evidence-based solutions that create lasting impact.
          </p>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4">
                  <Eye className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-bold text-stone-900">Vision</h2>
              </div>
              <p className="text-lg text-stone-700 leading-relaxed">
                We envision a world where environmental health and human wellbeing are inseparable,
                where sustainable practices are the norm, and where every community has access to
                clean air, water, and thriving ecosystems powered by innovative technology.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-bold text-stone-900">Mission</h2>
              </div>
              <p className="text-lg text-stone-700 leading-relaxed">
                To leverage artificial intelligence and cutting-edge technology to solve critical
                environmental challenges through interdisciplinary research, community partnerships,
                and data-driven approaches that deliver measurable impact.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-stone-900 mb-4">Core Values</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-12"></div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Lightbulb,
                  title: 'Innovation',
                  desc: 'We embrace creative approaches and cutting-edge technology to tackle complex environmental challenges'
                },
                {
                  icon: Users,
                  title: 'Collaboration',
                  desc: 'We partner with communities, researchers, and organizations as co-creators of solutions'
                },
                {
                  icon: Target,
                  title: 'Scientific Rigor',
                  desc: 'We maintain the highest standards of research integrity, methodology, and data transparency'
                },
                {
                  icon: Heart,
                  title: 'Environmental Justice',
                  desc: 'We center equity in all our research and ensure sustainable solutions benefit all communities'
                },
                {
                  icon: Globe,
                  title: 'Global Impact',
                  desc: 'We think globally while acting locally, addressing challenges that transcend borders'
                },
                {
                  icon: Eye,
                  title: 'Transparency',
                  desc: 'We openly share our findings, processes, and data with stakeholders and the public'
                }
              ].map((value, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-xl border border-stone-200 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-emerald-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-stone-900">{value.title}</h3>
                  <p className="text-stone-600">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* What We Do */}
          <div className="bg-white p-8 md:p-12 rounded-xl border border-stone-200 shadow-sm">
            <h2 className="text-3xl font-bold text-stone-900 mb-6 text-center">What We Do</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>

            <div className="space-y-6 text-stone-700 leading-relaxed max-w-4xl mx-auto">
              <p className="text-lg">
                The VIP Environmental Research Team at Georgia Tech is a multidisciplinary research
                group that applies artificial intelligence and machine learning to address pressing
                environmental challenges.
              </p>

              <p className="text-lg">
                Our work spans four key research areas: <strong>Climate Modeling</strong> using advanced
                AI algorithms, <strong>Biodiversity Conservation</strong> through technology-driven monitoring,
                <strong>Environmental Monitoring</strong> with smart sensor networks, and <strong>Sustainable
                Resource Management</strong> through data-driven optimization.
              </p>

              <p className="text-lg">
                We collaborate with environmental organizations, government agencies, and international
                research institutions to ensure our work creates real-world impact. Our team of faculty,
                PhD students, master's students, and undergraduates work together to publish cutting-edge
                research, develop open-source tools, and train the next generation of environmental scientists.
              </p>

              <p className="text-lg">
                Through our VIP (Vertically Integrated Projects) program, students gain hands-on experience
                working on long-term research projects that make a difference in addressing climate change,
                protecting biodiversity, and building sustainable communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="bg-gradient-to-br from-emerald-900 via-stone-800 to-stone-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Be Part of Our Mission
          </h2>
          <p className="text-xl text-stone-300 mb-8 leading-relaxed">
            Whether you're a student, researcher, or organization interested in environmental solutions,
            we'd love to hear from you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/team"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Meet Our Team
            </a>
            <a
              href="/contact"
              className="px-8 py-4 bg-stone-800 hover:bg-stone-700 text-white font-semibold rounded-lg border border-stone-600 transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
