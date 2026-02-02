import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { Leaf, Users, BookOpen, Target, Menu, X, ChevronDown } from 'lucide-react';

// Type definitions
interface NavigationProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

// Main App Component with Router
const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

// Scroll to top on route change
const ScrollToTop = () => {
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
};

// App Content with Navigation
const AppContent = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <Navigation
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mission" element={<MissionPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:type/:index" element={<PersonDetailPage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/teams/:teamIndex" element={<TeamDetailPage />} />
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/partners" element={<PartnersPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

// Navigation Component
const Navigation: React.FC<NavigationProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  React.useEffect(() => {
    const handleScroll = () => {
      // Show nav immediately on any scroll (only on home page)
      if (isHomePage) {
        setIsVisible(window.scrollY > 0);
      } else {
        setIsVisible(true);
      }
    };

    // Set initial visibility
    if (!isHomePage) {
      setIsVisible(true);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  const navItems = [
    { path: '/', label: 'Home', icon: Leaf },
    { path: '/mission', label: 'Mission', icon: Target },
    { path: '/team', label: 'People', icon: Users },
    { path: '/teams', label: 'Teams', icon: Users },
    { path: '/publications', label: 'Recent Events', icon: BookOpen },
    { path: '/partners', label: 'Partners', icon: Users }
  ];

  return (
    <nav className={`bg-white backdrop-blur-md text-gray-800 sticky top-0 z-50 border-b border-gray-100 transition-transform duration-300 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 text-xl font-semibold hover:opacity-80 transition-opacity"
          >
            <Leaf className="w-7 h-7 text-emerald-500" />
            <span className="hidden sm:inline text-gray-900">Chemical Equity Initiative</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Home Page
const HomePage = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate parallax values
  const heroHeight = 800;
  const scrollPercent = Math.min(scrollY / heroHeight, 1);
  const scale = Math.max(1 - scrollPercent * 0.3, 0.7);
  // Slower fade out for title - reduced from 1.5 to 0.8
  const opacity = Math.max(1 - scrollPercent * 0.8, 0);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden" style={{ minHeight: '90vh' }}>
        <div
          className="relative max-w-6xl mx-auto px-6 lg:px-8 py-24 md:py-32"
          style={{
            transform: `scale(${scale})`,
            opacity: opacity,
            transformOrigin: 'center center',
            willChange: 'transform, opacity'
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-5 py-2 bg-emerald-50 rounded-full mb-8">
              <span className="text-emerald-700 font-medium text-sm">Chemical Equity VIP</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-gray-900 tracking-tight">
              Exploring Chemical Equity
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
              A transdisciplinary project at the intersection of chemistry, public health, and advocacy—analyzing data to establish accurate understanding and identify calibrated risk management solutions.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => navigate('/teams')}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
              >
                Meet the Teams
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator Arrow */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 transition-opacity duration-500"
          style={{ opacity: opacity }}
        >
          <div className="flex flex-col items-center animate-bounce">
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '7', label: 'Recent Events' },
              { number: '13', label: 'Active Team Members' },
              { number: '6', label: 'Research Teams' }
            ].map((stat, i) => (
              <div key={i} className="text-center p-10 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <div className="text-5xl font-bold text-gray-900 mb-3">{stat.number}</div>
                <div className="text-gray-600 font-medium text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Focus Areas - Commented out for now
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
      */}
    </div>
  );
};

// Mission Page
const MissionPage = () => {
  return (
    <div className="py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900 tracking-tight">Our Mission</h1>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">
            The Chemical Equity Initiative is a transdisciplinary project at the intersection of chemistry, public health & policies and advocacy. We analyze state and federal data, leveraging molecular understanding of chemical reactivity, physical properties, and toxicity profiles. We further investigate context-sensitive and disaggregated data to establish accurate understanding and identify calibrated risk management solutions.
          </p>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light mt-6">
            Our results and studies are published in original research papers, with students as co-authors of the publications.
          </p>
        </div>

        <div className="space-y-12">
          <section className="bg-gray-50 p-10 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Goals</h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              The Chemical Equity VIP team analyzes state and federal data, leveraging molecular understanding of chemical reactivity, physical properties, and toxicity profiles. We study relationships between chemical exposure and economic, social, and racial backgrounds.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Results will be published in original research papers, with students serving as co-authors of the publications.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Key Questions We Address</h2>
            <div className="space-y-4">
              {[
                'Is there equity and equitable protection to chemicals in non-scientific professions which tangentially use chemicals?',
                'Which populations are more at risk to be exposed to harmful to health chemicals?',
                'Which chemicals are most likely to lead to chronic exposures and illnesses in non-technical professions?',
                'Do the current state and federal legislatures adequately and accurately monitor, protect and report chronic exposures to harmful chemicals?',
                'Which safeguards and safety measures are currently in place to protect vulnerable workers with limited resources?',
                'How can chemists and scientists effectively and actively support the broader public and workers\' awareness and safety in occupations which do not require technical trainings?'
              ].map((question, i) => (
                <div key={i} className="flex items-start py-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2.5 mr-4"></div>
                  <p className="text-gray-700 text-lg">{question}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-emerald-50 p-10 rounded-2xl">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Methods & Technologies</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-3 text-xl">Research Methods</h3>
                <ul className="space-y-3 text-gray-700 text-lg">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3">•</span>
                    <span>Literature review</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3">•</span>
                    <span>Data mining of state and federal databases</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-3 text-xl">Technologies</h3>
                <ul className="space-y-3 text-gray-700 text-lg">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3">•</span>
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
      image: '/images/people/pamela-pollet.jpg',
      profileLink: 'https://chemistry.gatech.edu/people/pamela-pollet',
      bio: 'Faculty in the School of Chemistry and Biochemistry at Georgia Institute of Technology. Dr. Pollet\'s research focuses on green chemistry, chemical safety, and sustainability.'
    },
    {
      name: 'Dr. Jenny Houlroyd',
      role: 'Co-Advisor',
      department: 'Safety, Health and Environmental Services',
      email: 'jenny.houlroyd@innovate.gatech.edu',
      initials: 'JH',
      bio: 'Industrial Hygienist (CIH, DrPH) specializing in occupational health and safety, with extensive research on silicosis prevention and engineered stone exposure.'
    }
  ];

  const students = [
    {
      name: 'Steven Murley',
      role: 'Website Team',
      bio: 'Full-stack developer. Bio in progress.',
      initials: 'SM',
      image: '/images/people/steven-murley.jpg'
    },
    // Atrazine Team
    {
      name: 'Gitanjali Pavuluri',
      role: 'Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'GP'
    },
    {
      name: 'Donovan Miller',
      role: 'Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'DM'
    },
    {
      name: 'Athena Moshonas-Apostolakos',
      role: 'Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'AMA'
    },
    // BioLab Team
    {
      name: 'Noah Kampman',
      role: 'BioLab Team',
      bio: 'Bio in progress.',
      initials: 'NK'
    },
    {
      name: 'Eva Launay-Fallasse',
      role: 'BioLab & Silicosis Teams',
      bio: 'Bio in progress.',
      initials: 'ELF'
    },
    {
      name: 'Felisity Collins',
      role: 'BioLab Team',
      bio: 'Bio in progress.',
      initials: 'FC'
    },
    {
      name: 'Lillian Sharp',
      role: 'BioLab & Silicosis Teams',
      bio: 'Bio in progress.',
      initials: 'LS'
    },
    // Silicosis Team
    {
      name: 'Tiffany Obuah',
      role: 'Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'TO'
    },
    {
      name: 'Shade Famakinwa',
      role: 'Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'SF'
    },
    {
      name: 'Rochelle Sun',
      role: 'Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'RS'
    },
    {
      name: 'Diana Gonzalez',
      role: 'Research Team',
      bio: 'Diana is a second year CHBE major and currently doing research in the Prausnitz lab.',
      initials: 'DG',
      image: '/images/people/diana-gonzalez.jpeg'
    },
    {
      name: 'John Pederson',
      role: 'Research Mentor - Simulation Team',
      bio: 'John is a graduate student in Prof. McDaniel group. His research interests are QM/MM methodology and multi-scale modeling of chemical systems. He is an inaugural member of the Chemical Equity Initiative and mentored students to model hazardous atmosphere in confined spaces.',
      initials: 'JP',
      image: '/images/people/john-pederson.jpg'
    },
    {
      name: 'Waynell Simbafo',
      role: 'Modeling Team',
      bio: 'Bio in progress.',
      initials: 'WS'
    }
  ];

  const alumni = [
    {
      name: 'Pranitha S Kaza',
      role: 'Alumni - Textiles & Seamstress Team',
      bio: 'Pranitha is currently a fourth-year undergraduate student at Georgia Tech (Class of 2026), majoring in Biochemistry with minors in Social Justice and Health & Medical Sciences. A member of VIP Chemical Equity for two years, she was on the Textiles & Seamstress Team looking into exploratory data suggesting higher incidence of mortality in seamstress populations due to breast and pulmonary cancers. Her professional interests are public health policy, women\'s health equity, and environmental health.',
      initials: 'PSK',
      image: '/images/people/pranitha-kaza.png'
    },
    {
      name: 'Diya Godavarti',
      role: 'Alumni',
      bio: 'Bio in progress.',
      initials: 'DG',
      image: '/images/people/diya-godavarti.jpg'
    },
    {
      name: 'Hunter J. Manning',
      role: 'Alumni - Atrazine & Silicosis Teams',
      bio: 'Bio in progress.',
      initials: 'HM',
      image: '/images/people/manning-hunter.jpg'
    },
    {
      name: 'Austen Monteith',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'AM'
    },
    {
      name: 'Sydney Moodie',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'SM'
    },
    {
      name: 'Mridula Kabilan',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'MK'
    },
    {
      name: 'Amartya Manda',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'AM'
    },
    {
      name: 'Isaiah Tanon',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'IT'
    },
    {
      name: 'Maggie Cong',
      role: 'Alumni - Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'MC'
    }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 tracking-tight">Our People</h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            Meet the advisors and students working together to advance chemical equity research.
          </p>
        </div>

        {/* Advisors Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-gray-900 text-center">Advisors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {advisors.map((advisor, i) => (
              <Link
                key={i}
                to={`/team/advisor/${i}`}
                className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer group block"
              >
                <div className="bg-gradient-to-br from-emerald-50 to-white p-8 flex items-center justify-center">
                  {'image' in advisor && advisor.image ? (
                    <img
                      src={advisor.image}
                      alt={advisor.name}
                      className="w-24 h-24 rounded-full object-cover shadow-md group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md group-hover:scale-105 transition-transform">
                      {advisor.initials}
                    </div>
                  )}
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{advisor.name}</h3>
                  <p className="text-sm text-emerald-600 font-medium">{advisor.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Students Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-gray-900 text-center">Students</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {students.map((student, i) => (
              <Link
                key={i}
                to={`/team/student/${i}`}
                className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer group block"
              >
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 flex items-center justify-center">
                  {'image' in student && student.image ? (
                    <img
                      src={student.image}
                      alt={student.name}
                      className="w-20 h-20 rounded-full object-cover shadow-md group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md group-hover:scale-105 transition-transform">
                      {student.initials}
                    </div>
                  )}
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">{student.name}</h3>
                  <p className="text-xs text-gray-500 font-medium line-clamp-1">{student.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Alumni Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-gray-900 text-center">Alumni</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {alumni.map((alum, i) => (
              <Link
                key={i}
                to={`/team/alumni/${i}`}
                className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer group block"
              >
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 flex items-center justify-center">
                  {alum.image ? (
                    <img
                      src={alum.image}
                      alt={alum.name}
                      className="w-20 h-20 rounded-full object-cover shadow-md group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md group-hover:scale-105 transition-transform">
                      {alum.initials}
                    </div>
                  )}
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">{alum.name}</h3>
                  <p className="text-xs text-gray-500 font-medium line-clamp-1">{alum.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Join Section */}
        <div className="bg-gray-50 p-12 rounded-2xl text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Join Our Team</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            No preparation required! We welcome students from all majors interested in chemistry, public health, and social justice.
          </p>
          <div className="inline-block bg-white p-6 rounded-xl shadow-sm">
            <p className="font-semibold text-gray-900 mb-2 text-lg">Team Meetings</p>
            <p className="text-gray-700">Full Team: Mondays 12:30-1:20 PM</p>
            <p className="text-gray-500 text-sm mt-1">Subteam meetings scheduled after classes begin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Teams Page
const TeamsPage = () => {
  const navigate = useNavigate();

  const teams = [
    {
      name: 'Atrazine Team',
      description: 'Atrazine, a common herbicide banned in the European Union but widely used in the United States, is associated with toxicity and endocrine disruption. This team investigates the relationship between atrazine exposure and endocrine-related cancer incidence, focusing on the health and safety of agricultural workers who are in regular contact with atrazine.',
      focus: 'Endocrine disruption, agricultural worker safety, health education',
      label: 'ATRAZINE',
      semesters: 3,
      surveyLink: undefined,
      image: '/images/team/Atrazine Team.png'
    },
    {
      name: 'BioLab Team',
      description: 'Our team is investigating the chemical aftermath of the BioLabs fire in Conyers, Georgia. We\'re meeting stakeholders conducting air sampling around the county and learning about residents experiences to gather qualitative data.',
      focus: 'Air quality sampling, community impact, qualitative research',
      label: 'BIOLAB',
      semesters: 1,
      surveyLink: undefined,
      image: '/images/team/BioLab Team.png'
    },
    {
      name: 'Silicosis Team',
      description: 'Our project focuses on silica exposure in the engineered stone workforce. We are working to educate and advocate for workers who may not know they are at risk of developing silicosis.',
      focus: 'Engineered stone exposure, worker education, advocacy',
      label: 'SILICOSIS',
      semesters: 3,
      surveyLink: 'https://gatech.co1.qualtrics.com/jfe/form/SV_0rG8gMSxg534Ufk',
      image: '/images/team/Silicosis Team.png'
    },
    {
      name: 'Modeling Time-Dependent Chemical Concentrations in Confined Spaces',
      description: 'This team focuses on modeling time-dependent chemical concentrations in confined spaces for general safety applications. Their manuscript "Modeling Time-Dependent Chemical Concentrations in Confined Spaces for General Safety Applications" is currently in submission to the ACS journal Chemical Health and Safety. Team members: John Pederson (Research Mentor), Diya Godavarti, and Waynell Simbafo.',
      focus: 'Chemical modeling, confined spaces, time-dependent concentration analysis, safety applications',
      label: 'MODELING',
      semesters: undefined,
      surveyLink: undefined,
      image: '/images/research/Modelling team Image.jpg'
    },
    {
      name: 'Textile Team',
      description: 'Information coming soon.',
      focus: 'Textile industry, chemical exposure, worker safety',
      label: 'TEXTILE',
      semesters: undefined,
      surveyLink: undefined,
      image: undefined
    },
    {
      name: 'Website Team',
      description: 'Developing and maintaining the Chemical Equity Initiative web presence.',
      focus: 'Web development, user experience, content management',
      label: 'WEB',
      semesters: undefined,
      surveyLink: undefined,
      image: '/images/team/Website Team.png'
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team, i) => (
            <Link
              key={i}
              to={`/teams/${i}`}
              className="bg-white rounded-lg border border-stone-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer hover:border-emerald-300 block"
            >
              {team.image ? (
                <div className="overflow-hidden">
                  <img
                    src={team.image}
                    alt={team.name}
                    className="w-full object-cover"
                  />
                </div>
              ) : (
                <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 h-64 flex items-center justify-center">
                  <div className="text-emerald-700 text-xl font-bold tracking-wider">
                    {team.label}
                  </div>
                </div>
              )}
              <div className="p-4">
                <h3 className="text-lg font-bold text-stone-900 mb-1">{team.name}</h3>
                {team.semesters && (
                  <p className="text-xs text-stone-500 mb-2">{team.semesters} semester{team.semesters !== 1 ? 's' : ''}</p>
                )}
                <p className="text-sm text-stone-600 line-clamp-2">{team.description}</p>
                <div className="mt-3 text-xs text-emerald-600 font-semibold">Click for details →</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Materials Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-stone-900 text-center">Recent Materials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/images/research/Silicosis Fall 24 Team Pamphlet (1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 hover:shadow-lg transition-all border border-stone-200 group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  Pamphlet
                </span>
                <BookOpen className="w-5 h-5 text-stone-400 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-emerald-600 transition-colors">
                Silicosis Fall 2024 Team Pamphlet
              </h3>
              <p className="text-stone-600 mb-4">Educational pamphlet on silicosis risks in the engineered stone workforce.</p>
              <p className="text-sm text-stone-500">Silicosis Team</p>
            </a>
            <a
              href="/images/research/SILICOSIS POSTER.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 hover:shadow-lg transition-all border border-stone-200 group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  Poster
                </span>
                <BookOpen className="w-5 h-5 text-stone-400 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-emerald-600 transition-colors">
                Silicosis Research Poster
              </h3>
              <p className="text-stone-600 mb-4">Research poster presenting findings on silica exposure and worker safety.</p>
              <p className="text-sm text-stone-500">Silicosis Team</p>
            </a>
          </div>
        </div>

        <div className="mt-16 bg-white p-8 rounded-xl border border-stone-200">
          <h2 className="text-2xl font-bold mb-4 text-stone-900 text-center">Join a Subteam</h2>
          <p className="text-center text-stone-600 mb-6 max-w-2xl mx-auto">
            Subteam meetings are scheduled after classes begin. All students are welcome to join based on their interests and availability.
          </p>
          <div className="text-center">
            <button
              onClick={() => navigate('/team')}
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
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900 tracking-tight">Publications & Research</h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            Our research on chemical equity and occupational exposure contributes to the scientific understanding of workplace safety and environmental justice.
          </p>
        </div>

        {/* Featured Special Issue */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-10 border border-emerald-100 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-4 inline-block">
                  FEATURED SPECIAL ISSUE
                </span>
                <h2 className="text-3xl font-bold mb-4 text-gray-900">The Chemical Exposure Multiverse</h2>
                <p className="text-gray-700 text-lg mb-4">
                  A special issue in ACS Chemical Health & Safety edited by Dr. Pamela Pollet, exploring chemical hazards through multidisciplinary insight.
                </p>
                <p className="text-gray-600 mb-6">
                  <strong>Cover Art:</strong> Designed by Maggie Cong, VIP Chemical Equity Alumni
                </p>
                <a
                  href="https://pubs.acs.org/page/achsc5/vi/chemical-exposure-multiverse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
                >
                  View Special Issue
                </a>
              </div>
              <div className="flex justify-center">
                <img
                  src="/images/research/achsc5.2025.32.issue-5.largecover.jpg"
                  alt="The Chemical Exposure Multiverse Cover Art by Maggie Cong"
                  className="rounded-xl shadow-xl max-w-sm w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Team Materials */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Recent Team Materials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/images/research/Silicosis Fall 24 Team Pamphlet (1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  Pamphlet
                </span>
                <BookOpen className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                Silicosis Fall 2024 Team Pamphlet
              </h3>
              <p className="text-gray-600 mb-4">Educational pamphlet on silicosis risks in the engineered stone workforce.</p>
              <p className="text-sm text-gray-500">Silicosis Team</p>
            </a>
            <a
              href="/images/research/SILICOSIS POSTER.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  Poster
                </span>
                <BookOpen className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                Silicosis Research Poster
              </h3>
              <p className="text-gray-600 mb-4">Research poster presenting findings on silica exposure and worker safety.</p>
              <p className="text-sm text-gray-500">Silicosis Team</p>
            </a>
          </div>
        </div>

        {/* Modeling Team Research */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Modeling Team Research</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Modeling Time-Dependent Chemical Concentrations in Confined Spaces for General Safety Applications
            </h3>
            <p className="text-gray-700 mb-4">
              <strong>Status:</strong> In submission to ACS Chemical Health & Safety
            </p>
            <p className="text-gray-600 mb-6">
              <strong>Team:</strong> John Pederson, Diya Godavarti, Waynell Simbafo
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <img
                src="/images/research/Modelling team Image.jpg"
                alt="Modeling Team Research Figure 1"
                className="rounded-lg shadow-md w-full"
              />
              <img
                src="/images/research/Picture2-modelling team.jpg"
                alt="Modeling Team Research Figure 2"
                className="rounded-lg shadow-md w-full"
              />
            </div>
          </div>
        </div>

        {/* Selected Publications - Dr. Pollet */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Selected Publications</h2>
          <p className="text-gray-600 mb-8">Pertinent to chemical safety and sustainability</p>

          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Dr. Pamela Pollet</h3>
            <a href="https://chemistry.gatech.edu/people/pamela-pollet" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700 font-semibold mb-6 inline-block">
              View Faculty Profile →
            </a>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                Pollet, P.*; Godavarti, D. R.; Launay-Fallasse, E.M.; Manning, H.J. ; Sharp, L.G. "Chemical Exposure and Equity", The Wicked Problem Teaching Toolkit Project, 2025, In Press.
              </p>
              <p className="leading-relaxed">
                Pollet, P. * "The Chemical Exposure Multiverse: Navigating Chemical Hazards through Multidisciplinary Insight", <em>ACS Chem. Health Saf.</em>, 2025, 32, 5, 530–531.
              </p>
              <p className="leading-relaxed">
                Pollet, P.*, Beuzard, J. "The Chemical Exposure Multiverse: A Call for Papers that Provide Accurate Toxicity and Exposure Data in the Laboratory and Beyond", <em>ACS Chem. Health Saf.</em> 2024, 31, 4, 268–269.
              </p>
              <p className="leading-relaxed">
                Pollet, P.*; Cunefare; K.A.; Davis; D.J.; Lisk, R.; Nair, S.; Alford, T., "Academia–Industry Partnership for R&D Safety Culture: The Partners in Lab Safety (PALS) Initiative", <em>ACS Chemical Health & Safety</em>, 2022, 29, 1, 79-86.
              </p>
              <p className="leading-relaxed">
                Zhang, S.; Xu, R.; Zhu, H.; Kern, R. E. B.; Spillman, M. G.; Chen, Ev. S.; Deng, Y.; Shen, S.; Kwag, S.; Clayton, E. A.; Mendelsohn, M. M.; Ozturk, A. N.; Burnham, A. E.; Erlinger, G. M.; Pederson, J. P.; Gelbaum, C.; Liotta, C.L.; Pollet, P.* "Reaction of Diphenyldiazomethane with Benzoic Acids in Batch and Continuous Flow", <em>Journal of Chemical Education</em>, 2021, 98, 2, 469-477.
              </p>
              <p className="leading-relaxed">
                P. Pollet*, S. Samanta, R. Apkarian, L. Gelbaum, J. Leisen, J, C. Kitchens, K. Griffith, K. Richman, C.A. Eckert, C. Liotta*. "CO2 Promoted Gel Formation of Hydrazine, Monomethylhydrazine, and Ethylenediamine: Structures and Properties". Invited contribution for Special edition, <em>IEC& Research</em>, 2019, 58(50), 22652-22662.
              </p>
              <p className="leading-relaxed">
                Huang Y.; Ureña-Benavides E. E.; Boigny A. J.; Campbell Z. S.; Mohammed F.; Pollet P.; Fisk J. S.; Holden B.; Eckert C. A.; Liotta C. L., "Butadiene sulfone as 'volatile', recyclable dipolar, aprotic solvent for conducting substitution and cycloaddition reactions", <em>Sustainable Chemical Processes</em>, 2015, 3, 1-10.
              </p>
              <p className="leading-relaxed">
                P. Pollet, E.A. Davey, E. E. Urena Benavides, C. A. Eckert, C. L. Liotta, "Solvents for Green and Sustainable Chemical Processes", Invited Manuscript, <em>Green Chemistry</em>, 2014, 16, 1034-1055.
              </p>
              <p className="leading-relaxed">
                P. Pollet; C. Eckert, C.Liotta, "Switchable Solvents", <em>Chem. Sci.</em>, 2011, 2 (4), 609 – 614.
              </p>
            </div>
          </div>
        </div>

        {/* Selected Publications - Dr. Houlroyd */}
        <div className="mb-20">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Dr. Jenny Houlroyd</h3>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                Soo, J.-C.; Houlroyd, J.; Warren, H.; Philpot, B. J.; Castillo, S. Respirable dust and respirable crystalline silica exposures among workers at stone countertop fabrication shops in Georgia from 2017 through 2023. <em>Annals of Work Exposures and Health</em> 2025. DOI: 10.1093/annweh/wxaf014.
              </p>
              <p className="leading-relaxed">
                Fazio, J. C.; Viragh, K.; Houlroyd, J.; Gandhi, S. A. A review of silicosis and other silica-related diseases in the engineered stone countertop processing industry. <em>Journal of Occupational Medicine and Toxicology</em> 2025, 20 (1), 9. DOI: 10.1186/s12995-025-00455-8.
              </p>
              <p className="leading-relaxed">
                Houlroyd, J., "What can hidden injuries tell us about workplace safety? With Jenny Houlroyd." <em>The Illusion of Safety Podcast</em> <a href="https://podcasts.apple.com/us/podcast/what-can-hidden-injuries-tell-us-about-workplace-safety/id1700162201?i=1000730417265" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Listen →</a>, October 6, 2025.
              </p>
              <p className="leading-relaxed">
                Qi, C, Meriaux, M., Philpot, B., Castillo, S., Houlroyd, J., "Let's Talk Engineering Controls." Second Meeting of the Georgia Silica Working Group. August 18, 2025. <a href="https://youtu.be/3ORcvUBXGlg?si=q93-dcTyZ7B4PAfs" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Watch →</a>
              </p>
              <p className="leading-relaxed">
                "Testimony to the OSHSB Board Meeting: Respirable Dust and Respirable Crystalline Silica Among Workers at Stone Countertop Fabrication Shops in Georgia (2017 through 2023)." OSH Standards Board. Session: Occupational Exposure to Respirable Crystalline Silica. December 19, 2024. <a href="https://videobookcase.org/oshsb/2024-12-19/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Watch →</a>
              </p>
              <p className="leading-relaxed">
                Houlroyd, J., Soo, J., Lavender, A., Santiago, M., Bankert, M., Gandhi, S., Patrick-Mudd, L., Abraham, J., Fortner, A., Harvey, R., Philpot, B. "Preventing Silicosis among Artificial Stone Countertop Fabricators." Working Group Kick-off Conference at Georgia Institute of Technology. Atlanta, GA, October 10, 2024.
              </p>
              <p className="leading-relaxed">
                Gandhi, S., Houlroyd, J., Vergara, X., "Issues in Screening, Diagnosis, and Workplace Controls." Preventing Silicosis: An Ancient Disease in Modern Times. Symposia at UCLA. May 16, 2024. <a href="https://coeh.ph.ucla.edu/symposia/preventing-silicosis/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Learn More →</a>
              </p>
              <p className="leading-relaxed">
                Houlroyd, J. "Emerging Industrial Hygiene Challenges: An In-Depth Analysis of the Growing Outbreak of Silicosis Among Engineered Stone Fabricators and Other Topics." Carolinas AIHA Winter Conference, PDC presentation. March 7, 2024.
              </p>
              <p className="leading-relaxed">
                Philpot, B., Houlroyd, J., Ainslie, V., Hendry, B., Castillo, S., Warren, H., Eck, C., "Stop silicosis for ever—a health training program for workers in the cut stone industry." American Public Health Association Annual Meeting and Expo, Atlanta, GA., November 14, 2023.
              </p>
              <p className="leading-relaxed">
                Houlroyd, J., Philpot, B., Ainslie, V., Hendry, B., Castillo, S., Warren, H., Eck, C., "Exposure to respirable crystalline silica from engineered stone." Poster Presentation, American Public Health Association Annual Meeting and Expo, Atlanta, GA., November 12, 2023.
              </p>
              <p className="leading-relaxed">
                Houlroyd, J. "The Emergence of Silicosis Among Stone Countertop Fabricators: A Call to Action." The Midwest Center for Occupational Health and Safety Webinar Series. University of Minnesota. October 10, 2023. <a href="https://www.sph.umn.edu/event/the-emergence-of-silicosis-among-stone-countertop-fabricators-a-call-to-action/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Learn More →</a>
              </p>
              <p className="leading-relaxed">
                Houlroyd, J. "Engineered Stone, Silica, and the Precautionary Principle." <em>SynergistNOW Blog Post</em>, American Industrial Hygiene Association. May 18, 2023. <a href="https://www.aiha.org/blog/engineered-stone-silica-and-the-precautionary-principle" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Read →</a>
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Get Involved</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            For inquiries about our research or collaboration opportunities, contact{' '}
            <a href="mailto:pamela.pollet@chemistry.gatech.edu" className="text-emerald-600 hover:text-emerald-700 font-semibold">
              Dr. Pamela Pollet
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

// Partners Page
const PartnersPage = () => {
  const guestSpeakers = [
    {
      name: 'Dr. Rebecca Watts Hull',
      title: 'Assistant Director, Faculty Development for Sustainability Education Initiatives',
      department: 'Center for Teaching and Learning, Georgia Tech',
      talkTitle: 'Academics and Advocacy',
      bio: 'Dr. Watts Hull directs strategic efforts and professional development programs that advance education for sustainability, engaging faculty across disciplines to embed real-world problem-solving into their course design and teaching practices. She serves on AASHE\'s Advisory Council and manages Georgia Tech\'s role as an AASHE Center for Sustainability Across the Curriculum.',
      profileLink: 'https://ctl.gatech.edu/rebecca-watts-hull-phd/',
      initials: 'RWH'
    }
    // Scott Smith - info pending from BioLab team
  ];

  const interviews = [
    {
      title: 'Employees claim company gave them false sense of security, now some are dying of cancer',
      source: '11Alive News',
      type: 'News Article',
      description: 'Coverage of a lawsuit involving Trimac Transportation where workers allege exposure to cancer-causing chemicals. The article highlights inadequate safety protocols and the human cost of workplace chemical exposure.',
      url: 'https://www.11alive.com/article/news/local/jobs/trimac-transportation-cancer-lawsuit-chemicals-dying/85-a5fd61ae-9652-4246-8f50-d0b00f24d494',
      topic: 'Chemical Exposure & Modeling Project'
    },
    {
      title: 'Chemical Exposure Investigation',
      source: 'YouTube',
      type: 'Video',
      description: 'Video interview discussing chemical exposure research and the modeling project.',
      url: 'https://www.youtube.com/watch?v=I9E_ZZoTns8',
      topic: 'Chemical Exposure & Modeling Project'
    }
  ];

  return (
    <div className="py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900 tracking-tight">Our Partners</h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            Collaboration and support from our partners make our research possible.
          </p>
        </div>

        {/* Partners Section */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl p-10 border border-gray-100 shadow-sm">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Georgia Tech Center for Teaching & Learning</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              We are grateful for the support of the Georgia Tech Center for Teaching & Learning, which has been instrumental in advancing our educational initiatives and research projects.
            </p>
            <div className="bg-emerald-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Grant Support</h3>
              <p className="text-gray-700 text-lg">
                This work is supported by the <strong>2024 Undergraduate Sustainability Education Innovation Grant</strong> from the Georgia Tech Center for Teaching & Learning.
              </p>
            </div>
          </div>
        </div>

        {/* Guest Speakers Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Guest Speakers</h2>
          <div className="grid grid-cols-1 gap-6">
            {guestSpeakers.map((speaker, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0 flex justify-center">
                    <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
                      {speaker.initials}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{speaker.name}</h3>
                        <p className="text-emerald-600 font-medium">{speaker.title}</p>
                        <p className="text-gray-500 text-sm">{speaker.department}</p>
                      </div>
                    </div>
                    <div className="bg-emerald-50 px-4 py-2 rounded-lg inline-block mb-4">
                      <span className="text-emerald-700 font-semibold">Talk: "{speaker.talkTitle}"</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-4">{speaker.bio}</p>
                    <a
                      href={speaker.profileLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 font-semibold"
                    >
                      View Profile →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* In the News Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">In the News</h2>
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <p className="text-gray-600 text-lg">
              Dr. Houlroyd has been conducting interviews on silicosis cases. News coverage coming soon.
            </p>
          </div>
        </div>

        {/* Interviews & Media Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Interviews & Media</h2>
          <p className="text-gray-600 mb-6">Past interviews related to chemical exposure and the modeling project.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {interviews.map((interview, i) => (
              <a
                key={i}
                href={interview.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all border border-gray-100 group block"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    {interview.type}
                  </span>
                  <BookOpen className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {interview.title}
                </h3>
                <p className="text-gray-600 mb-4">{interview.description}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">{interview.source}</p>
                  <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{interview.topic}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Resources Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Resources & Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all border border-gray-100">
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  Podcast
                </span>
                <BookOpen className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                BioLab Fire Investigation Podcast
              </h3>
              <p className="text-gray-600 mb-4">Interview with Pam Kirkland discussing the BioLab fire investigation and its impact on the community.</p>
              <p className="text-sm text-gray-500">Coming soon</p>
            </div>
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all border border-gray-100">
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  Video
                </span>
                <BookOpen className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Wicked Problem: Sustainability Education
              </h3>
              <p className="text-gray-600 mb-4">Multi-university project video featuring Hunter, Diya, Eva, Lilly, and team members discussing sustainability education.</p>
              <p className="text-sm text-gray-500">Coming soon - Video in editing</p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Interested in Partnering?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            For partnership and collaboration opportunities, contact{' '}
            <a href="mailto:pamela.pollet@chemistry.gatech.edu" className="text-emerald-600 hover:text-emerald-700 font-semibold">
              Dr. Pamela Pollet
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

// Team Detail Page
const TeamDetailPage = () => {
  const { teamIndex } = useParams<{ teamIndex: string }>();
  const navigate = useNavigate();
  const teams = [
    {
      name: 'Atrazine Team',
      description: 'Atrazine, a common herbicide banned in the European Union but widely used in the United States, is associated with toxicity and endocrine disruption. This team investigates the relationship between atrazine exposure and endocrine-related cancer incidence, focusing on the health and safety of agricultural workers who are in regular contact with atrazine.',
      focus: 'Endocrine disruption, agricultural worker safety, health education',
      label: 'ATRAZINE',
      semesters: 3,
      surveyLink: undefined,
      image: '/images/team/Atrazine Team.png'
    },
    {
      name: 'BioLab Team',
      description: 'Our team is investigating the chemical aftermath of the BioLabs fire in Conyers, Georgia. We\'re meeting stakeholders conducting air sampling around the county and learning about residents experiences to gather qualitative data.',
      focus: 'Air quality sampling, community impact, qualitative research',
      label: 'BIOLAB',
      semesters: 1,
      surveyLink: undefined,
      image: '/images/team/BioLab Team.png'
    },
    {
      name: 'Silicosis Team',
      description: 'Our project focuses on silica exposure in the engineered stone workforce. We are working to educate and advocate for workers who may not know they are at risk of developing silicosis.',
      focus: 'Engineered stone exposure, worker education, advocacy',
      label: 'SILICOSIS',
      semesters: 3,
      surveyLink: 'https://gatech.co1.qualtrics.com/jfe/form/SV_0rG8gMSxg534Ufk',
      image: '/images/team/Silicosis Team.png'
    },
    {
      name: 'Modeling Time-Dependent Chemical Concentrations in Confined Spaces',
      description: 'This team focuses on modeling time-dependent chemical concentrations in confined spaces for general safety applications. Their manuscript "Modeling Time-Dependent Chemical Concentrations in Confined Spaces for General Safety Applications" is currently in submission to the ACS journal Chemical Health and Safety. Team members: John Pederson (Research Mentor), Diya Godavarti, and Waynell Simbafo.',
      focus: 'Chemical modeling, confined spaces, time-dependent concentration analysis, safety applications',
      label: 'MODELING',
      semesters: undefined,
      surveyLink: undefined,
      image: '/images/research/Modelling team Image.jpg'
    },
    {
      name: 'Textile Team',
      description: 'Information coming soon.',
      focus: 'Textile industry, chemical exposure, worker safety',
      label: 'TEXTILE',
      semesters: undefined,
      surveyLink: undefined,
      image: undefined
    },
    {
      name: 'Website Team',
      description: 'Developing and maintaining the Chemical Equity Initiative web presence.',
      focus: 'Web development, user experience, content management',
      label: 'WEB',
      semesters: undefined,
      surveyLink: undefined,
      image: '/images/team/Website Team.png'
    }
  ];

  const parsedTeamIndex = parseInt(teamIndex || '0', 10);
  const team = teams[parsedTeamIndex];

  if (!team) {
    return <div>Team not found</div>;
  }

  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <button
          onClick={() => navigate('/teams')}
          className="mb-8 text-emerald-600 hover:text-emerald-700 font-semibold flex items-center"
        >
          ← Back to Teams
        </button>

        {/* Team Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-6 text-stone-900">{team.name}</h1>
          <div className="w-24 h-1 bg-emerald-600 mb-8"></div>
          {team.semesters && (
            <p className="text-lg text-stone-600 mb-4">Active for {team.semesters} semester{team.semesters !== 1 ? 's' : ''}</p>
          )}
        </div>

        {/* Team Image */}
        {team.image ? (
          <div className="mb-12">
            <img
              src={team.image}
              alt={team.name}
              className="w-full object-cover"
            />
          </div>
        ) : (
          <div className="mb-12 bg-gradient-to-br from-emerald-100 to-emerald-50 h-96 flex items-center justify-center">
            <div className="text-emerald-700 text-6xl font-bold tracking-wider">
              {team.label}
            </div>
          </div>
        )}

        {/* About Section */}
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-stone-900">About</h2>
            <p className="text-stone-700 leading-relaxed text-lg">{team.description}</p>
          </section>

          {/* Focus Areas */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-stone-900">Focus Areas</h2>
            <p className="text-stone-700 text-lg">{team.focus}</p>
          </section>

          {/* Survey Link */}
          {team.surveyLink && (
            <section>
              <h2 className="text-2xl font-bold mb-4 text-stone-900">Get Involved</h2>
              <p className="text-stone-700 mb-4">Help us with our research by taking our team survey.</p>
              <a
                href={team.surveyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
              >
                Take Team Survey
              </a>
            </section>
          )}

          {/* Join Section */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-stone-900">Interested in Joining?</h2>
            <p className="text-stone-700 mb-4">We welcome students from all majors. Subteam meetings are scheduled after classes begin.</p>
            <button
              onClick={() => navigate('/team')}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
            >
              Meet the Team
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

// Person Detail Page
const PersonDetailPage = () => {
  const { type, index } = useParams<{ type: 'advisor' | 'student' | 'alumni'; index: string }>();
  const navigate = useNavigate();
  const advisors = [
    {
      name: 'Dr. Pamela Pollet',
      role: 'Faculty Advisor',
      department: 'School of Chemistry and Biochemistry',
      email: 'pamela.pollet@chemistry.gatech.edu',
      initials: 'PP',
      image: '/images/people/pamela-pollet.jpg',
      profileLink: 'https://chemistry.gatech.edu/people/pamela-pollet',
      bio: 'Faculty in the School of Chemistry and Biochemistry at Georgia Institute of Technology. Dr. Pollet\'s research focuses on green chemistry, chemical safety, and sustainability.'
    },
    {
      name: 'Dr. Jenny Houlroyd',
      role: 'Co-Advisor',
      department: 'Safety, Health and Environmental Services',
      email: 'jenny.houlroyd@innovate.gatech.edu',
      initials: 'JH',
      bio: 'Industrial Hygienist (CIH, DrPH) specializing in occupational health and safety, with extensive research on silicosis prevention and engineered stone exposure.'
    }
  ];

  const students = [
    {
      name: 'Steven Murley',
      role: 'Website Team',
      bio: 'Full-stack developer. Bio in progress.',
      initials: 'SM',
      image: '/images/people/steven-murley.jpg'
    },
    // Atrazine Team
    {
      name: 'Gitanjali Pavuluri',
      role: 'Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'GP'
    },
    {
      name: 'Donovan Miller',
      role: 'Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'DM'
    },
    {
      name: 'Athena Moshonas-Apostolakos',
      role: 'Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'AMA'
    },
    // BioLab Team
    {
      name: 'Noah Kampman',
      role: 'BioLab Team',
      bio: 'Bio in progress.',
      initials: 'NK'
    },
    {
      name: 'Eva Launay-Fallasse',
      role: 'BioLab & Silicosis Teams',
      bio: 'Bio in progress.',
      initials: 'ELF'
    },
    {
      name: 'Felisity Collins',
      role: 'BioLab Team',
      bio: 'Bio in progress.',
      initials: 'FC'
    },
    {
      name: 'Lillian Sharp',
      role: 'BioLab & Silicosis Teams',
      bio: 'Bio in progress.',
      initials: 'LS'
    },
    // Silicosis Team
    {
      name: 'Tiffany Obuah',
      role: 'Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'TO'
    },
    {
      name: 'Shade Famakinwa',
      role: 'Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'SF'
    },
    {
      name: 'Rochelle Sun',
      role: 'Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'RS'
    },
    {
      name: 'Diana Gonzalez',
      role: 'Research Team',
      bio: 'Diana is a second year CHBE major and currently doing research in the Prausnitz lab.',
      initials: 'DG',
      image: '/images/people/diana-gonzalez.jpeg'
    },
    {
      name: 'John Pederson',
      role: 'Research Mentor - Simulation Team',
      bio: 'John is a graduate student in Prof. McDaniel group. His research interests are QM/MM methodology and multi-scale modeling of chemical systems. He is an inaugural member of the Chemical Equity Initiative and mentored students to model hazardous atmosphere in confined spaces.',
      initials: 'JP',
      image: '/images/people/john-pederson.jpg'
    },
    {
      name: 'Waynell Simbafo',
      role: 'Modeling Team',
      bio: 'Bio in progress.',
      initials: 'WS'
    }
  ];

  const alumni = [
    {
      name: 'Pranitha S Kaza',
      role: 'Alumni - Textiles & Seamstress Team',
      bio: 'Pranitha is currently a fourth-year undergraduate student at Georgia Tech (Class of 2026), majoring in Biochemistry with minors in Social Justice and Health & Medical Sciences. A member of VIP Chemical Equity for two years, she was on the Textiles & Seamstress Team looking into exploratory data suggesting higher incidence of mortality in seamstress populations due to breast and pulmonary cancers. Her professional interests are public health policy, women\'s health equity, and environmental health.',
      initials: 'PSK',
      image: '/images/people/pranitha-kaza.png'
    },
    {
      name: 'Diya Godavarti',
      role: 'Alumni',
      bio: 'Bio in progress.',
      initials: 'DG',
      image: '/images/people/diya-godavarti.jpg'
    },
    {
      name: 'Hunter J. Manning',
      role: 'Alumni - Atrazine & Silicosis Teams',
      bio: 'Bio in progress.',
      initials: 'HM',
      image: '/images/people/manning-hunter.jpg'
    },
    {
      name: 'Austen Monteith',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'AM'
    },
    {
      name: 'Sydney Moodie',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'SM'
    },
    {
      name: 'Mridula Kabilan',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'MK'
    },
    {
      name: 'Amartya Manda',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'AM'
    },
    {
      name: 'Isaiah Tanon',
      role: 'Alumni - Atrazine Team',
      bio: 'Bio in progress.',
      initials: 'IT'
    },
    {
      name: 'Maggie Cong',
      role: 'Alumni - Silicosis Team',
      bio: 'Bio in progress.',
      initials: 'MC'
    }
  ];

  const personIndex = parseInt(index || '0', 10);
  const person = type === 'advisor' ? advisors[personIndex] : type === 'student' ? students[personIndex] : alumni[personIndex];

  if (!person) {
    return <div>Person not found</div>;
  }

  const hasImage = 'image' in person && person.image;

  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <button
          onClick={() => navigate('/team')}
          className="mb-8 text-emerald-600 hover:text-emerald-700 font-semibold flex items-center"
        >
          ← Back to People
        </button>

        {/* Person Header with Image */}
        <div className="mb-12 flex flex-col items-center text-center">
          {hasImage ? (
            <img
              src={person.image}
              alt={person.name}
              className="w-48 h-48 rounded-full object-cover mb-6 shadow-lg"
            />
          ) : (
            <div className={`w-48 h-48 ${type === 'alumni' ? 'bg-stone-400' : type === 'advisor' ? 'bg-emerald-600' : 'bg-stone-400'} rounded-full flex items-center justify-center text-white text-5xl font-bold mb-6 shadow-lg`}>
              {person.initials}
            </div>
          )}
          <h1 className="text-5xl font-bold text-stone-900 mb-4">{person.name}</h1>
          <div className="w-24 h-1 bg-emerald-600 mb-6"></div>
          <p className={`text-xl font-semibold mb-2 ${type === 'alumni' ? 'text-stone-500' : 'text-emerald-700'}`}>{person.role}</p>
          {('department' in person && person.department) ? (
            <p className="text-stone-600 text-lg">{person.department as string}</p>
          ) : null}
        </div>

        {/* Content Sections */}
        <div className="space-y-12">
          {/* Bio Section */}
          {('bio' in person && person.bio) ? (
            <section>
              <h2 className="text-2xl font-bold mb-4 text-stone-900">About</h2>
              <p className="text-stone-700 leading-relaxed text-lg">{person.bio as string}</p>
            </section>
          ) : null}

          {/* Profile Link Section */}
          {('profileLink' in person && person.profileLink) ? (
            <section>
              <h2 className="text-2xl font-bold mb-4 text-stone-900">Faculty Profile</h2>
              <a
                href={person.profileLink as string}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
              >
                View Full Profile
              </a>
            </section>
          ) : null}

          {/* Contact Section */}
          {('email' in person) ? (
            <section>
              <h2 className="text-2xl font-bold mb-4 text-stone-900">Contact</h2>
              <p className="text-stone-700 mb-4">Feel free to reach out via email.</p>
              <a
                href={`mailto:${person.email as string}`}
                className="inline-block px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
              >
                Send Email
              </a>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
};

// Footer
const Footer = () => {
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
              {[
                { path: '/', label: 'Home' },
                { path: '/mission', label: 'Mission' },
                { path: '/team', label: 'People' },
                { path: '/teams', label: 'Teams' },
                { path: '/publications', label: 'Recent Events' },
                { path: '/partners', label: 'Partners' }
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block hover:text-emerald-400 transition-colors"
                >
                  {item.label}
                </Link>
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

export default App;