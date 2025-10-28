import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { teamGroups, teamMembers } from '../data/mockData';

export function TeamGroup() {
  const { slug } = useParams<{ slug: string }>();
  const group = teamGroups.find((g) => g.slug === slug);
  const members = teamMembers.filter((m) => m.group === slug);

  if (!group) {
    return (
      <div className="min-h-screen bg-white dark:bg-stone-900 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-stone-900 dark:text-white mb-4">
            Group Not Found
          </h1>
          <Link
            to="/team"
            className="text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Back to Team
          </Link>
        </div>
      </div>
    );
  }

  const groupLead = members.find((m) => m.role === 'Group Lead');
  const phdStudents = members.filter((m) => m.role === 'PhD Student');
  const msStudents = members.filter((m) => m.role === 'MS Student');
  const undergrads = members.filter((m) => m.role === 'Undergraduate');

  return (
    <div className="min-h-screen bg-white dark:bg-stone-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          to="/team"
          className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Teams
        </Link>

        {/* Group Header */}
        <div className={`bg-gradient-to-r ${group.color} rounded-lg p-8 text-white mb-12`}>
          <h1 className="text-4xl font-bold mb-4">{group.name}</h1>
          <p className="text-lg text-white/90 max-w-3xl mb-4">{group.description}</p>
          <p className="text-white/80">Led by {group.lead}</p>
        </div>

        {/* Group Lead */}
        {groupLead && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
              Group Lead
            </h2>
            <div className="bg-white dark:bg-stone-900 rounded-lg border-2 border-emerald-500 dark:border-emerald-500 overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0">
                  <img
                    src={groupLead.image}
                    alt={groupLead.name}
                    className="h-64 w-full md:w-64 object-cover"
                  />
                </div>
                <div className="p-6 flex-1">
                  <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-2">
                    {groupLead.name}
                  </h3>
                  <p className="text-emerald-600 dark:text-emerald-400 font-medium mb-3">
                    {groupLead.role}
                  </p>
                  <a
                    href={`mailto:${groupLead.email}`}
                    className="text-sm text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 mb-4"
                  >
                    <Mail className="w-4 h-4" />
                    {groupLead.email}
                  </a>
                  <p className="text-stone-700 dark:text-stone-300 mb-4">{groupLead.bio}</p>
                  <div>
                    <h4 className="text-sm font-semibold text-stone-900 dark:text-white mb-2">
                      Research Interests:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {groupLead.interests.map((interest, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-medium"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* PhD Students */}
        {phdStudents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
              PhD Students
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {phdStudents.map((member) => (
                <div
                  key={member.id}
                  className="bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all overflow-hidden"
                >
                  <div className="flex">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-32 w-32 object-cover flex-shrink-0"
                    />
                    <div className="p-4 flex-1">
                      <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1">
                        {member.name}
                      </h3>
                      <a
                        href={`mailto:${member.email}`}
                        className="text-xs text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 mb-2"
                      >
                        <Mail className="w-3 h-3" />
                        {member.email}
                      </a>
                      <p className="text-sm text-stone-700 dark:text-stone-300 mb-2 line-clamp-2">
                        {member.bio}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {member.interests.slice(0, 2).map((interest, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* MS Students */}
        {msStudents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
              Master's Students
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {msStudents.map((member) => (
                <div
                  key={member.id}
                  className="bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all overflow-hidden"
                >
                  <div className="flex">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-32 w-32 object-cover flex-shrink-0"
                    />
                    <div className="p-4 flex-1">
                      <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1">
                        {member.name}
                      </h3>
                      <a
                        href={`mailto:${member.email}`}
                        className="text-xs text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 mb-2"
                      >
                        <Mail className="w-3 h-3" />
                        {member.email}
                      </a>
                      <p className="text-sm text-stone-700 dark:text-stone-300 mb-2 line-clamp-2">
                        {member.bio}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {member.interests.slice(0, 2).map((interest, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Undergraduates */}
        {undergrads.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
              Undergraduate Researchers
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {undergrads.map((member) => (
                <div
                  key={member.id}
                  className="bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all overflow-hidden text-center"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-32 w-32 object-cover mx-auto mt-4 rounded-full"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1">
                      {member.name}
                    </h3>
                    <a
                      href={`mailto:${member.email}`}
                      className="text-xs text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 inline-flex items-center gap-1 mb-2"
                    >
                      <Mail className="w-3 h-3" />
                      {member.email}
                    </a>
                    <p className="text-sm text-stone-700 dark:text-stone-300 mb-2 line-clamp-2">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
