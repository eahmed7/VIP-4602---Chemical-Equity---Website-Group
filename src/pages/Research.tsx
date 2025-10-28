import { Calendar, Tag, User } from 'lucide-react';
import { projects } from '../data/mockData';

export function Research() {
  const activeProjects = projects.filter((p) => p.status === 'Active');
  const completedProjects = projects.filter((p) => p.status === 'Completed');

  return (
    <div className="min-h-screen bg-white dark:bg-stone-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-4">
            Our Research
          </h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          <p className="text-lg text-stone-600 dark:text-stone-300 max-w-3xl mx-auto">
            Explore our cutting-edge research projects in environmental AI, climate modeling,
            sustainable technology, and conservation science.
          </p>
        </div>

        {/* Active Projects */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-8">
            Active Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {activeProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-stone-800 rounded-lg overflow-hidden border border-stone-200 dark:border-stone-700 hover:shadow-xl transition-shadow"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-semibold">
                      {project.status}
                    </span>
                    <span className="text-sm text-stone-500 dark:text-stone-400 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Since {new Date(project.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-3">
                    {project.title}
                  </h3>

                  <p className="text-stone-600 dark:text-stone-300 mb-4">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <User className="w-4 h-4" />
                      <span>Led by {project.lead}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-medium flex items-center gap-1"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Completed Projects */}
        <section>
          <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-8">
            Completed Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {completedProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-stone-800 rounded-lg overflow-hidden border border-stone-200 dark:border-stone-700 hover:shadow-xl transition-shadow opacity-90"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover grayscale-[30%]"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 rounded-full text-xs font-semibold">
                      {project.status}
                    </span>
                    <span className="text-sm text-stone-500 dark:text-stone-400 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(project.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-3">
                    {project.title}
                  </h3>

                  <p className="text-stone-600 dark:text-stone-300 mb-4">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <User className="w-4 h-4" />
                      <span>Led by {project.lead}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 rounded-full text-xs font-medium flex items-center gap-1"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research Areas */}
        <section className="mt-16 bg-white dark:bg-stone-800 rounded-lg p-8 border border-stone-200 dark:border-stone-700">
          <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6 text-center">
            Research Areas
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {['Machine Learning', 'Computer Vision', 'Natural Language Processing', 'Robotics'].map(
              (area, idx) => (
                <div
                  key={idx}
                  className="text-center p-4 bg-stone-50 dark:bg-stone-700 rounded-lg"
                >
                  <h3 className="font-semibold text-stone-900 dark:text-white">{area}</h3>
                </div>
              )
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
