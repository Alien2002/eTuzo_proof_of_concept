import { Building2, Trophy, Calendar, Users, CheckCircle, Clock, Award as AwardIcon } from 'lucide-react';

interface OrganizationProfileProps {
  onSelectAward: () => void;
}

const activeAwards = [
  {
    id: 1,
    title: 'Annual Innovation Excellence Award 2026',
    description: 'Recognizing breakthrough innovations that transform industries and improve lives',
    categories: 5,
    status: 'voting-open',
    statusLabel: 'Voting Open',
    endDate: '2026-02-28',
    participants: 342
  },
  {
    id: 2,
    title: 'Digital Transformation Leadership Award',
    description: 'Celebrating leaders who drive successful digital transformation initiatives',
    categories: 3,
    status: 'applications-open',
    statusLabel: 'Applications Open',
    endDate: '2026-03-15',
    participants: 156
  },
  {
    id: 3,
    title: 'Emerging Tech Startup of the Year',
    description: 'Honoring promising startups leveraging emerging technologies',
    categories: 4,
    status: 'applications-open',
    statusLabel: 'Applications Open',
    endDate: '2026-03-30',
    participants: 89
  }
];

const pastAwards = [
  {
    id: 4,
    title: 'Innovation Excellence Award 2025',
    year: '2025',
    winners: 12,
    participants: 567
  },
  {
    id: 5,
    title: 'Innovation Excellence Award 2024',
    year: '2024',
    winners: 10,
    participants: 423
  }
];

export function OrganizationProfile({ onSelectAward }: OrganizationProfileProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Logo */}
            <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
              <Building2 className="w-12 h-12 text-blue-600" />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/30 backdrop-blur-sm border border-white/30 rounded-full text-sm font-medium mb-4">
                <CheckCircle className="w-4 h-4" />
                Verified Organization
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                RIDC - Tech Innovation Foundation
              </h1>
              <p className="text-xl text-blue-100 mb-6 max-w-3xl">
                A global non-profit organization dedicated to identifying, celebrating, and supporting breakthrough innovations in technology that have the potential to transform industries and improve lives worldwide.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-blue-200" />
                  <span className="font-semibold">5 Active Awards</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-200" />
                  <span className="font-semibold">1,250+ Participants</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-200" />
                  <span className="font-semibold">Since 2018</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Awards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Active Awards</h2>
            <p className="text-gray-600">Currently accepting applications or voting</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeAwards.map(award => (
              <div
                key={award.id}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {award.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {award.description}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-4 ${
                    award.status === 'voting-open'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {award.statusLabel}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-1">
                    <AwardIcon className="w-4 h-4" />
                    <span>{award.categories} categories</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{award.participants} participants</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Ends {new Date(award.endDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={onSelectAward}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                  {award.status === 'voting-open' ? (
                    <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
                      Vote Now
                    </button>
                  ) : (
                    <button className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
                      Apply
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Awards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Past Awards</h2>
            <p className="text-gray-600">View previous winners and results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastAwards.map(award => (
              <div
                key={award.id}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-500">{award.year}</div>
                    <div className="text-xs text-gray-400">Completed</div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {award.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    <span>{award.winners} winners</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{award.participants}</span>
                  </div>
                </div>

                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  View Results
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Organization</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4">
                Founded in 2018, the Tech Innovation Foundation has become a leading voice in identifying and celebrating technological breakthroughs that make a real difference in the world.
              </p>
              <p className="mb-4">
                Our mission is to recognize innovators who push the boundaries of what's possible, from AI and machine learning to sustainable technology and healthcare innovations.
              </p>
              <p>
                We believe in transparency, fairness, and community-driven recognition. All our awards feature public voting, expert judging panels, and clear criteria to ensure the most deserving innovations are celebrated.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
