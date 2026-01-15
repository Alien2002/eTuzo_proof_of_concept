import { Calendar, CheckCircle, FileText, Trophy, Users, Vote, Download, Share2, Clock } from 'lucide-react';

export function AwardOverview() {
  const categories = [
    {
      name: 'Best AI Innovation',
      description: 'Breakthrough applications of artificial intelligence',
      nominees: 12
    },
    {
      name: 'Sustainable Technology',
      description: 'Eco-friendly and environmentally conscious innovations',
      nominees: 8
    },
    {
      name: 'Healthcare Innovation',
      description: 'Technologies improving patient care and health outcomes',
      nominees: 15
    },
    {
      name: 'Digital Transformation',
      description: 'Innovations driving organizational digital change',
      nominees: 10
    },
    {
      name: "People's Choice",
      description: 'Community favorite innovation across all categories',
      nominees: 45
    }
  ];

  const timeline = [
    { phase: 'Applications Open', date: 'Jan 15, 2026', status: 'completed' },
    { phase: 'Applications Close', date: 'Feb 15, 2026', status: 'completed' },
    { phase: 'Voting Period', date: 'Feb 16 - Feb 28, 2026', status: 'current' },
    { phase: 'Judging Period', date: 'Mar 1 - Mar 7, 2026', status: 'upcoming' },
    { phase: 'Results Announcement', date: 'Mar 15, 2026', status: 'upcoming' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <div className="text-sm text-blue-100 mb-4">
              <span>Tech Innovation Foundation</span>
              <span className="mx-2">/</span>
              <span className="text-white">Annual Innovation Excellence Award 2026</span>
            </div>

            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/30 backdrop-blur-sm border border-white/30 rounded-full text-sm font-semibold mb-6">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
              Voting Now Open
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Annual Innovation Excellence Award 2026
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Celebrating breakthrough innovations in technology that transform industries and improve lives worldwide. Join thousands in recognizing the year's most impactful innovations.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-blue-200" />
                <span className="font-semibold">5 Categories</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-200" />
                <span className="font-semibold">342 Participants</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-200" />
                <span className="font-semibold">12 Days Remaining</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2">
                <Vote className="w-5 h-5" />
                Vote Now
              </button>
              <button className="px-8 py-3 bg-blue-500/30 backdrop-blur-sm border border-white/30 text-white rounded-lg font-semibold hover:bg-blue-500/50 transition-colors flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Award Timeline</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative p-4 rounded-lg border-2 ${
                  item.status === 'current'
                    ? 'border-green-500 bg-green-50'
                    : item.status === 'completed'
                    ? 'border-gray-300 bg-gray-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {item.status === 'completed' && (
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={`text-sm font-semibold mb-2 ${
                  item.status === 'current' ? 'text-green-700' : 'text-gray-700'
                }`}>
                  {item.phase}
                </div>
                <div className={`text-xs ${
                  item.status === 'current' ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {item.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Award Categories</h2>
            <p className="text-gray-600">Vote for nominees in each category</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {category.description}
                    </p>
                  </div>
                  <div className="ml-4 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full whitespace-nowrap">
                    {category.nominees} Nominees
                  </div>
                </div>

                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  View Nominees & Vote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules & Eligibility */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Rules */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Voting Rules</h2>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Public voting is open to all registered users</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Each user can vote once per category</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Votes are anonymous and cannot be changed after submission</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Final results combine public votes (60%) and expert judging (40%)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Voting closes on February 28, 2026 at 11:59 PM</span>
                </li>
              </ul>
            </div>

            {/* Eligibility */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Eligibility Criteria</h2>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Innovation must have been launched or significantly updated in 2025</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Must demonstrate measurable impact or potential</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Open to companies, organizations, and individuals worldwide</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Applicants must provide supporting documentation and case studies</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Previous winners may reapply with new innovations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Award Documents</h2>
          
          <div className="grid md:grid-cols-3 gap-4">
            <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all group">
              <Download className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Official Rules</div>
                <div className="text-sm text-gray-500">PDF, 2.4 MB</div>
              </div>
            </button>

            <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all group">
              <Download className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Judging Criteria</div>
                <div className="text-sm text-gray-500">PDF, 1.8 MB</div>
              </div>
            </button>

            <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all group">
              <Download className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Terms & Conditions</div>
                <div className="text-sm text-gray-500">PDF, 980 KB</div>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
