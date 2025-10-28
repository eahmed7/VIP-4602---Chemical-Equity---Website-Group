import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Leaf, ArrowRight } from 'lucide-react';
import { newsItems } from '../data/mockData';

export function Home() {
  return (
    <div>
      {/* Hero Section with Gradient */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-stone-800 to-stone-900 text-white">
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-3 mb-6">
              <Leaf className="w-12 h-12 text-emerald-400" />
              <span className="text-emerald-400 font-semibold text-lg">Environmental Research</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Advancing Sustainable Solutions for a Thriving Planet
            </h1>
            <p className="text-xl text-stone-300 mb-8 leading-relaxed">
              Our interdisciplinary team at Georgia Tech is dedicated to understanding and addressing
              critical environmental challenges through rigorous research, AI innovation, and community engagement.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/about">
                <Button
                  size="lg"
                  className="px-8 py-6 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Learn More About Us <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/publications">
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-6 bg-stone-800 hover:bg-stone-700 text-white font-semibold rounded-lg border border-stone-600"
                >
                  View Publications
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '20', label: 'Team Members' },
              { number: '4', label: 'Research Groups' },
              { number: '50+', label: 'Publications' },
              { number: '8+', label: 'Years of Impact' }
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 bg-stone-50 rounded-xl border border-stone-200">
                <div className="text-4xl font-bold text-emerald-700 mb-2">{stat.number}</div>
                <div className="text-stone-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Focus Areas */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-stone-900">Research Focus Areas</h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          <p className="text-center text-stone-600 mb-12 max-w-2xl mx-auto">
            Our work spans multiple domains of environmental science and technology
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Climate Modeling', desc: 'Using AI and machine learning to improve climate predictions and understand environmental patterns' },
              { title: 'Biodiversity Conservation', desc: 'Developing technology-driven solutions to protect and restore diverse ecosystems and wildlife' },
              { title: 'Sustainable Agriculture', desc: 'Advancing farming practices that protect ecosystems while enhancing food security' },
              { title: 'Environmental Monitoring', desc: 'Creating smart sensor networks and data analysis tools for real-time environmental tracking' },
              { title: 'Conservation Technology', desc: 'Building AI-powered tools to support wildlife conservation and habitat protection efforts' },
              { title: 'Resource Management', desc: 'Optimizing water, energy, and land use through data-driven decision-making systems' }
            ].map((area, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-stone-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-stone-900">{area.title}</h3>
                <p className="text-stone-600">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-stone-900">
            Latest News
          </h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-12"></div>
          <div className="grid md:grid-cols-3 gap-8">
            {newsItems.map((item) => (
              <div
                key={item.id}
                className="bg-stone-50 rounded-xl p-6 border border-stone-200 hover:shadow-lg transition-shadow"
              >
                <div className="text-sm text-emerald-600 font-semibold mb-2">
                  {new Date(item.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-stone-600">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-emerald-900 via-stone-800 to-stone-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Join Our Research Team
          </h2>
          <p className="text-xl text-stone-300 mb-8 leading-relaxed">
            We are always looking for passionate students and researchers dedicated to environmental solutions
            and innovation.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="px-8 py-6 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
