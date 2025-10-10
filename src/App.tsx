import React, { useState } from 'react';
import { Leaf, Users, BookOpen, Target, Menu, X } from 'lucide-react';

// Type definitions
type PageType = 'home' | 'mission' | 'team' | 'publications';

interface NavigationProps {
  currentPage: PageType;
  setPage: (page: PageType) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

interface HomePageProps {
  setPage: (page: PageType) => void;
}

interface FooterProps {
  setPage: (page: PageType) => void;
}

// Simple Router Component
const Router = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pages: Record<PageType, React.ReactNode> = {
    home: <HomePage setPage={setCurrentPage} />,
    mission: <MissionPage />,
    team: <TeamPage />,
    publications: <PublicationsPage />
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation 
        currentPage={currentPage} 
        setPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main>
        {pages[currentPage]}
      </main>
      <Footer setPage={setCurrentPage} />
    </div>
  );
};

// Navigation Component
const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage, mobileMenuOpen, setMobileMenuOpen }) => {
  const navItems: Array<{ id: PageType; label: string; icon: typeof Leaf }> = [
    { id: 'home', label: 'Home', icon: Leaf },
    { id: 'mission', label: 'Mission', icon: Target },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'publications', label: 'Publications', icon: BookOpen }
  ];

  return (
    <nav className="bg-stone-900 text-stone-100 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => setPage('home')}
            className="flex items-center space-x-2 text-xl font-bold hover:text-emerald-400 transition-colors"
          >
            <Leaf className="w-8 h-8 text-emerald-500" />
            <span className="hidden sm:inline">EcoResearch Lab</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`px-4 py-2 rounded-md transition-colors flex items-center space-x-2 ${
                  currentPage === item.id 
                    ? 'bg-emerald-600 text-white' 
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-stone-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-md transition-colors flex items-center space-x-3 ${
                  currentPage === item.id 
                    ? 'bg-emerald-600 text-white' 
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Home Page
const HomePage: React.FC<HomePageProps> = ({ setPage }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-stone-800 to-stone-900 text-white">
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
              Our interdisciplinary team is dedicated to understanding and addressing 
              critical environmental challenges through rigorous research and community engagement.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setPage('mission')}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Our Mission
              </button>
              <button 
                onClick={() => setPage('publications')}
                className="px-8 py-4 bg-stone-800 hover:bg-stone-700 text-white font-semibold rounded-lg transition-all border border-stone-600"
              >
                View Research
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '50+', label: 'Research Publications' },
              { number: '12', label: 'Team Members' },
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
          <p className="text-center text-stone-600 mb-12 max-w-2xl mx-auto">
            Our work spans multiple domains of environmental science
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Climate Resilience', desc: 'Developing strategies for communities to adapt to changing climate conditions' },
              { title: 'Sustainable Agriculture', desc: 'Advancing farming practices that protect ecosystems and enhance food security' },
              { title: 'Water Conservation', desc: 'Researching efficient water management and preservation techniques' },
              { title: 'Biodiversity', desc: 'Protecting and restoring diverse ecosystems and wildlife habitats' },
              { title: 'Renewable Energy', desc: 'Exploring clean energy solutions for sustainable communities' },
              { title: 'Environmental Justice', desc: 'Ensuring equitable access to healthy environments for all communities' }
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
    </div>
  );
};

// Mission Page
const MissionPage = () => {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-6 text-stone-900">Our Mission</h1>
          <div className="w-24 h-1 bg-emerald-600 mb-8"></div>
          <p className="text-2xl text-stone-700 leading-relaxed">
            To advance environmental sustainability through rigorous scientific research, 
            community partnership, and evidence-based policy advocacy.
          </p>
        </div>

        <div className="space-y-8">
          <section className="bg-white p-8 rounded-xl border border-stone-200">
            <h2 className="text-2xl font-bold mb-4 text-stone-900 flex items-center">
              <Target className="w-6 h-6 mr-3 text-emerald-600" />
              Vision
            </h2>
            <p className="text-stone-700 leading-relaxed">
              We envision a world where environmental health and human wellbeing are inseparable, 
              where sustainable practices are the norm, and where every community has access to 
              clean air, water, and thriving ecosystems.
            </p>
          </section>

          <section className="bg-white p-8 rounded-xl border border-stone-200">
            <h2 className="text-2xl font-bold mb-4 text-stone-900">Core Values</h2>
            <div className="space-y-4">
              {[
                { title: 'Scientific Rigor', desc: 'We maintain the highest standards of research integrity and methodology' },
                { title: 'Community Collaboration', desc: 'We partner with local communities as co-creators of knowledge' },
                { title: 'Environmental Justice', desc: 'We center equity in all our research and advocacy efforts' },
                { title: 'Innovation', desc: 'We embrace creative approaches to complex environmental challenges' },
                { title: 'Transparency', desc: 'We openly share our findings and processes with stakeholders' }
              ].map((value, i) => (
                <div key={i} className="flex">
                  <div className="flex-shrink-0 w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-4"></div>
                  <div>
                    <h3 className="font-bold text-stone-900 mb-1">{value.title}</h3>
                    <p className="text-stone-600">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-emerald-50 p-8 rounded-xl border border-emerald-200">
            <h2 className="text-2xl font-bold mb-4 text-stone-900">Our Approach</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              We believe effective environmental research requires:
            </p>
            <ul className="space-y-3 text-stone-700">
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span><strong>Interdisciplinary collaboration</strong> across natural sciences, social sciences, and humanities</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span><strong>Long-term field research</strong> that captures ecological patterns over time</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span><strong>Community-engaged methods</strong> that value local and traditional knowledge</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span><strong>Action-oriented outcomes</strong> that inform policy and practice</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

// Team Page
const TeamPage = () => {
  const team = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Principal Investigator',
      bio: 'Environmental ecologist with 15+ years researching climate adaptation strategies',
      image: '👩‍🔬'
    },
    {
      name: 'Dr. James Chen',
      role: 'Research Scientist',
      bio: 'Specializes in sustainable agriculture and soil health restoration',
      image: '👨‍🔬'
    },
    {
      name: 'Dr. Maria Rodriguez',
      role: 'Research Scientist',
      bio: 'Water conservation expert focused on community-based solutions',
      image: '👩‍🔬'
    },
    {
      name: 'Dr. Michael Thompson',
      role: 'Senior Researcher',
      bio: 'Biodiversity conservation and ecosystem restoration specialist',
      image: '👨‍🔬'
    },
    {
      name: 'Emily Parker',
      role: 'PhD Candidate',
      bio: 'Studying renewable energy integration in rural communities',
      image: '👩‍💼'
    },
    {
      name: 'David Kim',
      role: 'PhD Candidate',
      bio: 'Researching environmental justice and policy implementation',
      image: '👨‍💼'
    }
  ];

  return (
    <div className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-stone-900">Our Team</h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            A diverse group of dedicated researchers, scientists, and scholars working together 
            to create a sustainable future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div key={i} className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 h-48 flex items-center justify-center text-7xl">
                {member.image}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1 text-stone-900">{member.name}</h3>
                <p className="text-emerald-700 font-semibold mb-3">{member.role}</p>
                <p className="text-stone-600 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white p-8 rounded-xl border border-stone-200">
          <h2 className="text-2xl font-bold mb-4 text-stone-900 text-center">Join Our Team</h2>
          <p className="text-center text-stone-600 mb-6 max-w-2xl mx-auto">
            We're always looking for passionate researchers and collaborators. 
            Check back for open positions and research opportunities.
          </p>
          <div className="text-center">
            <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors">
              View Opportunities
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Publications Page
const PublicationsPage = () => {
  const publications = [
    {
      year: 2024,
      title: 'Climate-Resilient Agriculture: A Framework for Smallholder Farmers',
      authors: 'Mitchell, S., Chen, J., Rodriguez, M.',
      journal: 'Environmental Science & Policy',
      type: 'Journal Article'
    },
    {
      year: 2024,
      title: 'Water Conservation Strategies in Semi-Arid Regions',
      authors: 'Rodriguez, M., Thompson, M.',
      journal: 'Journal of Hydrology',
      type: 'Journal Article'
    },
    {
      year: 2023,
      title: 'Biodiversity Restoration in Urban Ecosystems',
      authors: 'Thompson, M., Parker, E.',
      journal: 'Urban Ecology Review',
      type: 'Journal Article'
    },
    {
      year: 2023,
      title: 'Community Solar: Lessons from Implementation',
      authors: 'Parker, E., Mitchell, S.',
      journal: 'Renewable Energy Journal',
      type: 'Research Paper'
    },
    {
      year: 2023,
      title: 'Environmental Justice in Policy Making',
      authors: 'Kim, D., Rodriguez, M.',
      journal: 'Policy Studies Journal',
      type: 'Journal Article'
    },
    {
      year: 2022,
      title: 'Soil Health Indicators for Sustainable Farming',
      authors: 'Chen, J., Thompson, M.',
      journal: 'Agriculture, Ecosystems & Environment',
      type: 'Journal Article'
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-stone-900">Publications</h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Our research contributes to the global knowledge base on environmental sustainability 
            and climate action.
          </p>
        </div>

        <div className="space-y-6">
          {publications.map((pub, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-stone-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">
                  {pub.year}
                </span>
                <span className="text-sm text-stone-500">{pub.type}</span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{pub.title}</h3>
              <p className="text-stone-600 mb-2">{pub.authors}</p>
              <p className="text-emerald-700 italic">{pub.journal}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-emerald-50 p-8 rounded-xl border border-emerald-200">
          <h2 className="text-2xl font-bold mb-4 text-stone-900 text-center">Stay Updated</h2>
          <p className="text-center text-stone-700 mb-6">
            Subscribe to receive notifications about new publications and research findings.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Footer
const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="w-8 h-8 text-emerald-500" />
              <span className="text-xl font-bold text-white">EcoResearch Lab</span>
            </div>
            <p className="text-stone-400">
              Advancing environmental sustainability through science and community partnership.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {(['home', 'mission', 'team', 'publications'] as const).map((page) => (
                <button
                  key={page}
                  onClick={() => setPage(page)}
                  className="block hover:text-emerald-400 transition-colors capitalize"
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <p className="text-stone-400">
              Email: info@ecoresearchlab.org<br />
              Phone: (555) 123-4567<br />
              Address: 123 Research Way
            </p>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-8 pt-8 text-center text-stone-500">
          <p>© 2024 EcoResearch Lab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Router;