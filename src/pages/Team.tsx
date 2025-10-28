import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import { teamGroups } from '../data/mockData';

export function Team() {
  return (
    <div className="min-h-screen bg-white dark:bg-stone-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-4">
            Our Team
          </h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          <p className="text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
            Our research team is organized into specialized groups, each focused on advancing different areas of environmental science and technology.
          </p>
        </div>

        {/* Research Groups Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {teamGroups.map((group) => (
            <Link
              key={group.id}
              to={`/team/${group.slug}`}
              className="group block"
            >
              <div className="bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all hover:shadow-xl overflow-hidden h-full">
                <div className={`h-2 bg-gradient-to-r ${group.color}`} />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {group.name}
                      </h2>
                      <p className="text-sm text-stone-600 dark:text-stone-400 mb-3">
                        Led by {group.lead}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-stone-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                  </div>

                  <p className="text-stone-700 dark:text-stone-300 mb-4">
                    {group.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                    <Users className="w-4 h-4" />
                    <span>{group.memberCount} members</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Team Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">20</div>
            <div className="text-emerald-100">Team Members</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">4</div>
            <div className="text-emerald-100">Research Groups</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">4</div>
            <div className="text-emerald-100">Faculty Leads</div>
          </div>
          <div className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">12</div>
            <div className="text-emerald-100">PhD Students</div>
          </div>
        </div>

        {/* Past Research Groups */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-4 text-center">
            Past Research Groups
          </h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          <p className="text-center text-stone-600 dark:text-stone-300 mb-8 max-w-2xl mx-auto">
            Former research groups that have completed their work and contributed to our mission.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: 'Urban Ecology & Smart Cities',
                years: '2018-2023',
                lead: 'Dr. Robert Chen',
                description: 'Developed AI models for urban planning and sustainable city infrastructure. Published 15+ papers and deployed tools used by 3 major cities.',
              },
              {
                name: 'Ocean Microplastics Detection',
                years: '2019-2022',
                lead: 'Dr. Maria Santos',
                description: 'Created computer vision systems for identifying and tracking microplastics in marine environments. Technology now used by environmental agencies.',
              },
              {
                name: 'Agricultural Drought Prediction',
                years: '2017-2021',
                lead: 'Dr. James Wilson',
                description: 'Built predictive models for drought forecasting to help farmers optimize water usage. System deployed across 5 states.',
              },
            ].map((group, i) => (
              <div
                key={i}
                className="bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 p-6 opacity-90"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-stone-900 dark:text-white">
                    {group.name}
                  </h3>
                  <span className="px-3 py-1 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 rounded-full text-xs font-semibold whitespace-nowrap ml-2">
                    {group.years}
                  </span>
                </div>
                <p className="text-sm text-stone-600 dark:text-stone-400 mb-3">
                  Led by {group.lead}
                </p>
                <p className="text-stone-700 dark:text-stone-300 text-sm">
                  {group.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Alumni Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-4 text-center">
            Alumni
          </h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          <p className="text-center text-stone-600 dark:text-stone-300 mb-8 max-w-2xl mx-auto">
            Celebrating our former team members who have gone on to make significant contributions in their fields.
          </p>

          <div className="bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 p-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Dr. Alex Martinez', year: '2022', position: 'Research Scientist at NASA' },
                { name: 'Dr. Priya Sharma', year: '2021', position: 'Assistant Professor at MIT' },
                { name: 'Jessica Wong', year: '2023', position: 'ML Engineer at Google' },
                { name: 'Marcus Johnson', year: '2022', position: 'Climate Analyst at NOAA' },
                { name: 'Fatima Hassan', year: '2021', position: 'Data Scientist at Microsoft' },
                { name: 'Carlos Rivera', year: '2020', position: 'Environmental Consultant' },
              ].map((alum, i) => (
                <div
                  key={i}
                  className="p-4 bg-stone-50 dark:bg-stone-800 rounded-lg border border-stone-200 dark:border-stone-700"
                >
                  <h3 className="font-bold text-stone-900 dark:text-white mb-1">
                    {alum.name}
                  </h3>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 mb-2">
                    Class of {alum.year}
                  </p>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    {alum.position}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Join Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">
            Join Our Team
          </h2>
          <p className="mb-6 max-w-2xl mx-auto text-emerald-50">
            We welcome talented students and researchers who are passionate about environmental science and AI.
            If you're interested in joining our team, please reach out!
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-white text-emerald-600 hover:bg-emerald-50 rounded-lg font-medium transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
