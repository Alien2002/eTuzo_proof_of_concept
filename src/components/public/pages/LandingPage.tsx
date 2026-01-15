import { Building2, Trophy, Users, TrendingUp } from 'lucide-react';

interface LandingPageProps {
  onSelectOrganization: () => void;
}

const organizations = [
  {
    id: 1,
    name: 'Tech Innovation Foundation',
    description: 'Celebrating breakthrough innovations in technology and digital transformation',
    activeAwards: 5,
    totalParticipants: 1250,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    name: 'Global Education Alliance',
    description: 'Recognizing excellence in teaching, research, and educational leadership',
    activeAwards: 3,
    totalParticipants: 890,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    name: 'Healthcare Heroes Initiative',
    description: 'Honoring outstanding contributions to healthcare and patient care',
    activeAwards: 4,
    totalParticipants: 2100,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 4,
    name: 'Sustainability Champions',
    description: 'Awarding environmental stewardship and sustainable business practices',
    activeAwards: 6,
    totalParticipants: 1580,
    color: 'from-amber-500 to-orange-500'
  },
  {
    id: 5,
    name: 'Arts & Culture Council',
    description: 'Celebrating creative excellence in visual arts, music, and performance',
    activeAwards: 2,
    totalParticipants: 675,
    color: 'from-rose-500 to-red-500'
  },
  {
    id: 6,
    name: 'Community Impact Network',
    description: 'Recognizing social impact initiatives and community development',
    activeAwards: 7,
    totalParticipants: 1920,
    color: 'from-indigo-500 to-blue-500'
  }
];

export function LandingPage({ onSelectOrganization }: LandingPageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Celebrating Excellence Across Organizations
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              A transparent, centralized platform for award management, voting, and recognition
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Explore Awards
              </button>
              <button className="px-8 py-3 bg-blue-500/30 backdrop-blur-sm border border-white/30 text-white rounded-lg font-semibold hover:bg-blue-500/50 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">24</div>
              <div className="text-sm text-gray-600">Organizations</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-3">
                <Trophy className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">127</div>
              <div className="text-sm text-gray-600">Active Awards</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">45K</div>
              <div className="text-sm text-gray-600">Participants</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-lg mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">98%</div>
              <div className="text-sm text-gray-600">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Organizations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Participating Organizations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore awards from leading organizations across various sectors and industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {organizations.map(org => (
              <button
                key={org.id}
                onClick={onSelectOrganization}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all group text-left"
              >
                {/* Header with gradient icon */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${org.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                    {org.activeAwards} Active
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {org.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {org.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    <span>{org.activeAwards} awards</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{org.totalParticipants.toLocaleString()}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Participate?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of individuals and organizations celebrating excellence
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Browse Active Awards
            </button>
            <button className="px-8 py-3 bg-blue-500/30 backdrop-blur-sm border border-white/30 text-white rounded-lg font-semibold hover:bg-blue-500/50 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
