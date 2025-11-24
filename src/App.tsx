import React, { useState } from 'react';
import { Leaf, Users, BookOpen, Target, Menu, X } from 'lucide-react';

// Type definitions
type PageType = 'home' | 'mission' | 'team' | 'teams' | 'publications';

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
    teams: <TeamsPage setPage={setCurrentPage} />,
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
    { id: 'team', label: 'People', icon: Users },
    { id: 'teams', label: 'Teams', icon: Users },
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
            <span className="hidden sm:inline">Chemical Equity Initiative</span>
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
              <span className="text-emerald-400 font-semibold text-lg">Georgia Tech VIP Program</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Exploring Chemical Equity
            </h1>
            <p className="text-xl text-stone-300 mb-8 leading-relaxed">
              Our team investigates chronic chemical exposures in occupations that tangentially use chemicals—such as agriculture, transportation, and construction sectors—analyzing relationships between chemical exposure, socioeconomic factors and public health.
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
              { number: 'Forthcoming', label: 'Research Publications' },
              { number: 'Growing', label: 'Team Members' },
              { number: 'Active', label: 'VIP Team Status' }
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
            Our work bridges chemistry, public health, and social justice
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Occupational Chemical Exposure', desc: 'Investigating chronic chemical exposures in agriculture, transportation, and construction sectors' },
              { title: 'Environmental Justice & Equity', desc: 'Analyzing relationships between chemical exposure and economic, social, and racial backgrounds' },
              { title: 'Data Mining & Analysis', desc: 'Leveraging state and federal data to identify patterns in chemical exposure and worker safety' },
              { title: 'Chemical Toxicity Profiling', desc: 'Understanding chemical reactivity, physical properties, and toxicity profiles' },
              { title: 'Worker Safety & Protection', desc: 'Evaluating safeguards and safety measures for vulnerable workers with limited resources' },
              { title: 'Public Health Policy', desc: 'Assessing whether current legislatures adequately monitor, protect, and report chronic exposures' }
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
          <p className="text-xl text-stone-700 leading-relaxed">
            The Chemical Equity Initiative is a transdisciplinary project at the intersection of chemistry, public health & policies and advocacy. We analyze state and federal data, leveraging molecular understanding of chemical reactivity, physical properties, and toxicity profiles. We further investigate context-sensitive and disaggregated data to establish accurate understanding and identify calibrated risk management solutions.
          </p>
          <p className="text-xl text-stone-700 leading-relaxed mt-4">
            Our results and studies are published in original research papers, with students as co-authors of the publications.
          </p>
        </div>

        <div className="space-y-8">
          <section className="bg-white p-8 rounded-xl border border-stone-200">
            <h2 className="text-2xl font-bold mb-4 text-stone-900 flex items-center">
              <Target className="w-6 h-6 mr-3 text-emerald-600" />
              Goals
            </h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              The Chemical Equity VIP team analyzes state and federal data, leveraging molecular understanding of chemical reactivity, physical properties, and toxicity profiles. We study relationships between chemical exposure and economic, social, and racial backgrounds.
            </p>
            <p className="text-stone-700 leading-relaxed">
              Results will be published in original research papers, with students serving as co-authors of the publications.
            </p>
          </section>

          <section className="bg-white p-8 rounded-xl border border-stone-200">
            <h2 className="text-2xl font-bold mb-4 text-stone-900">Key Questions We Address</h2>
            <div className="space-y-4">
              {[
                'Is there equity and equitable protection to chemicals in non-scientific professions which tangentially use chemicals?',
                'Which populations are more at risk to be exposed to harmful to health chemicals?',
                'Which chemicals are most likely to lead to chronic exposures and illnesses in non-technical professions?',
                'Do the current state and federal legislatures adequately and accurately monitor, protect and report chronic exposures to harmful chemicals?',
                'Which safeguards and safety measures are currently in place to protect vulnerable workers with limited resources?',
                'How can chemists and scientists effectively and actively support the broader public and workers\' awareness and safety in occupations which do not require technical trainings?'
              ].map((question, i) => (
                <div key={i} className="flex">
                  <div className="flex-shrink-0 w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-4"></div>
                  <p className="text-stone-700">{question}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-emerald-50 p-8 rounded-xl border border-emerald-200">
            <h2 className="text-2xl font-bold mb-4 text-stone-900">Methods & Technologies</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-stone-900 mb-2">Research Methods</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Literature review</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Data mining of state and federal databases</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-2">Technologies</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Data analysis and visualization software (such as Tableau)</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

// Team Page (People)
const TeamPage = () => {
  const advisors = [
    {
      name: 'Dr. Pamela Pollet',
      role: 'Faculty Advisor',
      department: 'School of Chemistry and Biochemistry',
      email: 'pamela.pollet@chemistry.gatech.edu',
      initials: 'PP',
      image: '/images/people/pamela-pollet.jpg'
    },
    {
      name: 'Jenny Houlroyd',
      role: 'Co-Advisor',
      department: 'Safety, Health and Environmental Services',
      email: 'jenny.houlroyd@innovate.gatech.edu',
      initials: 'JH'
    }
  ];

  const students = [
    {
      name: 'Steven Murley',
      role: 'VIP Team Member',
      bio: 'Full-stack developer on the website team. Bio in progress.',
      initials: 'SM',
      image: '/images/people/steven-murley.jpg'
    }
  ];

  const alumni = [
    {
      name: 'Diya Godavarti',
      role: 'Alumni',
      bio: 'Bio in progress.',
      initials: 'DG',
      image: '/images/people/diya-godavarti.jpg'
    },
    {
      name: 'Manning Hunter',
      role: 'Alumni',
      bio: 'Bio in progress.',
      initials: 'MH',
      image: '/images/people/manning-hunter.jpg'
    }
  ];

  return (
    <div className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-stone-900">Our People</h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Meet the advisors and students working together to advance chemical equity research.
          </p>
        </div>

        {/* Advisors Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-stone-900 text-center">Advisors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {advisors.map((advisor, i) => (
              <div key={i} className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 h-48 flex items-center justify-center">
                  {'image' in advisor && advisor.image ? (
                    <img
                      src={advisor.image}
                      alt={advisor.name}
                      className="w-32 h-32 rounded-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <div className={`w-32 h-32 bg-emerald-600 rounded-full flex items-center justify-center text-white text-4xl font-bold ${'image' in advisor && advisor.image ? 'hidden' : ''}`}>
                    {advisor.initials}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 text-stone-900">{advisor.name}</h3>
                  <p className="text-emerald-700 font-semibold mb-2">{advisor.role}</p>
                  <p className="text-stone-600 mb-3 text-sm">{advisor.department}</p>
                  <a href={`mailto:${advisor.email}`} className="text-emerald-600 hover:text-emerald-700 text-sm break-all">
                    {advisor.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Students Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-stone-900 text-center">Students</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {students.map((student, i) => (
              <div key={i} className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 h-48 flex items-center justify-center">
                  {'image' in student && student.image ? (
                    <img
                      src={student.image}
                      alt={student.name}
                      className="w-32 h-32 rounded-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <div className={`w-32 h-32 bg-stone-400 rounded-full flex items-center justify-center text-white text-4xl font-bold ${'image' in student && student.image ? 'hidden' : ''}`}>
                    {student.initials}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 text-stone-900">{student.name}</h3>
                  <p className="text-emerald-700 font-semibold mb-3">{student.role}</p>
                  <p className="text-stone-600 leading-relaxed">{student.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-stone-500 italic">More student profiles coming soon...</p>
          </div>
        </div>

        {/* Alumni Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-stone-900 text-center">Alumni</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {alumni.map((alum, i) => (
              <div key={i} className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-stone-100 to-stone-50 h-48 flex items-center justify-center">
                  {alum.image ? (
                    <img
                      src={alum.image}
                      alt={alum.name}
                      className="w-32 h-32 rounded-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <div className={`w-32 h-32 bg-stone-400 rounded-full flex items-center justify-center text-white text-4xl font-bold ${alum.image ? 'hidden' : ''}`}>
                    {alum.initials}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 text-stone-900">{alum.name}</h3>
                  <p className="text-stone-500 font-semibold mb-3">{alum.role}</p>
                  <p className="text-stone-600 leading-relaxed">{alum.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join Section */}
        <div className="bg-white p-8 rounded-xl border border-stone-200">
          <h2 className="text-2xl font-bold mb-4 text-stone-900 text-center">Join Our Team</h2>
          <p className="text-center text-stone-600 mb-6 max-w-2xl mx-auto">
            No preparation required! We welcome students from all majors interested in chemistry, public health, and social justice.
          </p>
          <div className="text-center space-y-4">
            <div className="bg-emerald-50 p-4 rounded-lg inline-block">
              <p className="font-semibold text-stone-900 mb-2">Team Meetings</p>
              <p className="text-stone-700">Full Team: Mondays 12:30-1:20 PM</p>
              <p className="text-stone-600 text-sm">Subteam meetings scheduled after classes begin</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Teams Page
interface TeamsPageProps {
  setPage: (page: PageType) => void;
}

const TeamsPage: React.FC<TeamsPageProps> = ({ setPage }) => {
  const teams = [
    {
      name: 'Data Analysis Team',
      description: 'Mining and analyzing state and federal chemical exposure data',
      focus: 'Statistical analysis, data visualization, pattern identification',
      label: 'DATA'
    },
    {
      name: 'Literature Review Team',
      description: 'Reviewing scientific literature on chemical toxicity and occupational exposure',
      focus: 'Research synthesis, chemical profiling, toxicity assessment',
      label: 'LIT'
    },
    {
      name: 'Policy Research Team',
      description: 'Examining current regulations and worker protection legislation',
      focus: 'Legislative analysis, policy evaluation, compliance assessment',
      label: 'POLICY'
    },
    {
      name: 'Social Justice Team',
      description: 'Investigating equity dimensions of chemical exposure across populations',
      focus: 'Demographic analysis, disparity identification, environmental justice',
      label: 'JUSTICE'
    }
  ];

  return (
    <div className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-stone-900">Research Teams</h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Our VIP team is organized into focused subteams, each tackling different aspects of chemical equity research.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teams.map((team, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 h-32 flex items-center justify-center">
                <div className="text-emerald-800 text-2xl font-bold tracking-wider">
                  {team.label}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-stone-900">{team.name}</h3>
                <p className="text-stone-700 mb-4 leading-relaxed">{team.description}</p>
                <div className="bg-emerald-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-emerald-900 mb-1">Focus Areas:</p>
                  <p className="text-sm text-stone-700">{team.focus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white p-8 rounded-xl border border-stone-200">
          <h2 className="text-2xl font-bold mb-4 text-stone-900 text-center">Join a Subteam</h2>
          <p className="text-center text-stone-600 mb-6 max-w-2xl mx-auto">
            Subteam meetings are scheduled after classes begin. All students are welcome to join based on their interests and availability.
          </p>
          <div className="text-center">
            <button
              onClick={() => setPage('team')}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
            >
              Meet the Team
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Publications Page
const PublicationsPage = () => {
  return (
    <div className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-stone-900">Publications</h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Our research on chemical equity and occupational exposure will contribute to the scientific understanding of workplace safety and environmental justice.
          </p>
        </div>

        <div className="bg-white p-12 rounded-xl border border-stone-200 text-center">
          <h2 className="text-3xl font-bold mb-4 text-stone-900">Research in Progress</h2>
          <p className="text-lg text-stone-600 mb-6 max-w-2xl mx-auto">
            Our team is actively conducting research on chronic chemical exposures in non-technical occupations. Publications are forthcoming, with student team members as co-authors.
          </p>
          <div className="bg-emerald-50 p-6 rounded-lg max-w-2xl mx-auto">
            <h3 className="font-bold text-stone-900 mb-3">Current Research Focus</h3>
            <ul className="text-left space-y-2 text-stone-700">
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span>Analysis of state and federal chemical exposure data</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span>Chemical toxicity profiling in agriculture, transportation, and construction sectors</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span>Equity analysis across economic, social, and racial backgrounds</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-2">•</span>
                <span>Evaluation of current worker protection legislation</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-emerald-50 p-8 rounded-xl border border-emerald-200">
          <h2 className="text-2xl font-bold mb-4 text-stone-900 text-center">Stay Updated</h2>
          <p className="text-center text-stone-700 mb-6">
            Check back for updates on our research findings and forthcoming publications.
          </p>
          <div className="text-center">
            <p className="text-stone-600">
              For inquiries, contact{' '}
              <a href="mailto:pamela.pollet@chemistry.gatech.edu" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                Dr. Pamela Pollet
              </a>
            </p>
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
              <span className="text-xl font-bold text-white">Chemical Equity Initiative</span>
            </div>
            <p className="text-stone-400">
              Exploring chemical equity at the intersection of chemistry, public health, and social justice.
            </p>
            <p className="text-stone-400 mt-3 text-sm">
              Georgia Tech VIP Program
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {(['home', 'mission', 'team', 'teams', 'publications'] as const).map((page) => (
                <button
                  key={page}
                  onClick={() => setPage(page)}
                  className="block hover:text-emerald-400 transition-colors capitalize"
                >
                  {page === 'team' ? 'People' : page}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Contact & Meetings</h3>
            <div className="text-stone-400 space-y-2">
              <p>
                <strong className="text-white">Faculty Advisor:</strong><br />
                Dr. Pamela Pollet<br />
                <a href="mailto:pamela.pollet@chemistry.gatech.edu" className="text-emerald-400 hover:text-emerald-300 text-sm">
                  pamela.pollet@chemistry.gatech.edu
                </a>
              </p>
              <p>
                <strong className="text-white">Co-Advisor:</strong><br />
                Jenny Houlroyd<br />
                <a href="mailto:jenny.houlroyd@innovate.gatech.edu" className="text-emerald-400 hover:text-emerald-300 text-sm">
                  jenny.houlroyd@innovate.gatech.edu
                </a>
              </p>
              <p className="pt-2">
                <strong className="text-white">Team Meetings:</strong><br />
                Mondays 12:30-1:20 PM
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-8 pt-8 text-center text-stone-500">
          <p>© 2024 Chemical Equity Initiative - Georgia Institute of Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Router;