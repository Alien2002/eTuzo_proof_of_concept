import { UserCircle, Search, Vote, CheckCircle, Shield, BarChart3, Info } from 'lucide-react';

export function HowToVote() {
  const steps = [
    {
      number: 1,
      icon: UserCircle,
      title: 'Create or Login to Your Account',
      description: 'Sign up for a free account or log in if you already have one. You only need to verify your email address to start voting.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: 2,
      icon: Search,
      title: 'Browse Active Awards',
      description: 'Explore awards from participating organizations. Filter by category, industry, or timeline to find awards that interest you.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      number: 3,
      icon: Vote,
      title: 'Review Nominees',
      description: 'Read detailed profiles of each nominee, including their achievements, case studies, and supporting materials.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      number: 4,
      icon: CheckCircle,
      title: 'Cast Your Vote',
      description: 'Select your choice in each category and submit your votes. You can vote in one or all categories based on award rules.',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const rules = [
    {
      title: 'One Vote Per Category',
      description: 'You can vote once in each category per award. Your vote is final and cannot be changed.',
      icon: CheckCircle
    },
    {
      title: 'Anonymous Voting',
      description: 'Your vote is completely anonymous. We never share who you voted for publicly.',
      icon: Shield
    },
    {
      title: 'Fair Counting',
      description: 'All votes are counted equally and combined with expert judging where applicable.',
      icon: BarChart3
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              How to Vote
            </h1>
            <p className="text-xl text-blue-100">
              Your vote matters. Learn how to participate in award voting and help recognize excellence across organizations.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Voting Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to cast your vote
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="flex gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute top-20 left-8 w-0.5 h-full bg-gray-200 -z-10 hidden md:block last:hidden"></div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full mb-3">
                      Step {step.number}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voting Rules */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Voting Rules & Policies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding how votes are counted and protected
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {rules.map((rule, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <rule.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {rule.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {rule.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Who Can Vote?</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Public Awards</h3>
                  <p className="text-gray-700">
                    Anyone with a verified account can vote in public awards. No special membership or qualifications required.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Restricted Awards</h3>
                  <p className="text-gray-700">
                    Some awards may be restricted to specific groups (industry professionals, organization members, etc.). These restrictions are clearly marked on each award page.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-purple-50 border border-purple-200 rounded-lg">
                <Shield className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Verification Required</h3>
                  <p className="text-gray-700">
                    All voters must have a verified email address. Some awards may require additional verification to ensure voting integrity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: 'Can I change my vote after submitting?',
                  a: 'No, votes are final once submitted to ensure voting integrity. Please review your choices carefully before confirming.'
                },
                {
                  q: 'How are votes counted?',
                  a: 'Public votes are combined with expert judging according to each award\'s specific weighting (typically 60% public, 40% judges). The exact formula is published in each award\'s rules.'
                },
                {
                  q: 'Is my vote anonymous?',
                  a: 'Yes, all votes are completely anonymous. We never share individual voting records publicly.'
                },
                {
                  q: 'When are results announced?',
                  a: 'Results are announced on the date specified in each award\'s timeline, typically within 2-3 weeks after voting closes.'
                }
              ].map((faq, index) => (
                <details key={index} className="bg-white border border-gray-200 rounded-lg p-6 group">
                  <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    {faq.q}
                    <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="mt-4 text-gray-600">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Vote?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Browse active awards and make your voice heard
          </p>
          <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            View Active Awards
          </button>
        </div>
      </section>
    </div>
  );
}
