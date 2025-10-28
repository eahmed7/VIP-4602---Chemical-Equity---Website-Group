import { useState } from 'react';
import { FileText, ExternalLink, Calendar, Users } from 'lucide-react';
import { publications } from '../data/mockData';

export function Publications() {
  const [filter, setFilter] = useState<'all' | 'journal' | 'conference'>('all');

  const filteredPubs = publications.filter((pub) => {
    if (filter === 'all') return true;
    return pub.type.toLowerCase() === filter;
  });

  const pubsByYear = filteredPubs.reduce((acc, pub) => {
    if (!acc[pub.year]) {
      acc[pub.year] = [];
    }
    acc[pub.year].push(pub);
    return acc;
  }, {} as Record<number, typeof publications>);

  const years = Object.keys(pubsByYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-white dark:bg-stone-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-4">
            Publications
          </h1>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          <p className="text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
            Explore our published research in top-tier conferences and journals.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700'
            }`}
          >
            All Publications
          </button>
          <button
            onClick={() => setFilter('journal')}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              filter === 'journal'
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700'
            }`}
          >
            Journals
          </button>
          <button
            onClick={() => setFilter('conference')}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              filter === 'conference'
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700'
            }`}
          >
            Conferences
          </button>
        </div>

        {/* Publications by Year */}
        {years.map((year) => (
          <section key={year} className="mb-12">
            <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-6 flex items-center gap-2">
              <Calendar className="w-8 h-8" />
              {year}
            </h2>
            <div className="space-y-6">
              {pubsByYear[year].map((pub) => (
                <div
                  key={pub.id}
                  className="bg-white dark:bg-stone-800 rounded-lg p-6 border border-stone-200 dark:border-stone-700 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-1">
                            {pub.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400 mb-2">
                            <Users className="w-4 h-4" />
                            <span>{pub.authors.join(', ')}</span>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            pub.type === 'Journal'
                              ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                              : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {pub.type}
                        </span>
                      </div>

                      <div className="mb-3">
                        <p className="text-emerald-600 dark:text-emerald-400 font-medium">
                          {pub.venue}
                        </p>
                      </div>

                      <p className="text-stone-600 dark:text-stone-300 mb-4 text-sm">
                        {pub.abstract}
                      </p>

                      <div className="flex gap-4">
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                        >
                          <ExternalLink className="w-4 h-4" />
                          DOI: {pub.doi}
                        </a>
                        <a
                          href={pub.pdf}
                          className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                        >
                          <FileText className="w-4 h-4" />
                          PDF
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {filteredPubs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-stone-500 dark:text-stone-400">
              No publications found for the selected filter.
            </p>
          </div>
        )}

        {/* Stats Section */}
        <section className="mt-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg p-8 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">{publications.length}</div>
              <div className="text-emerald-100">Total Publications</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">
                {publications.filter((p) => p.type === 'Journal').length}
              </div>
              <div className="text-emerald-100">Journal Articles</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">
                {publications.filter((p) => p.type === 'Conference').length}
              </div>
              <div className="text-emerald-100">Conference Papers</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
