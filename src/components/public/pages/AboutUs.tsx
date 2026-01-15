import { Target, Heart, Shield, Users, Award, TrendingUp, Building2, Sparkles } from 'lucide-react';

export function AboutUs() {
  const values = [
    {
      icon: Shield,
      title: 'Transparency',
      description: 'Open voting processes, clear criteria, and published results ensure complete transparency in every award.'
    },
    {
      icon: Heart,
      title: 'Fairness',
      description: 'Equal opportunity for all qualified applicants with unbiased judging and democratic voting systems.'
    },
    {
      icon: Users,
      title: 'Community-Driven',
      description: 'Public participation in voting combined with expert evaluation creates balanced, representative results.'
    },
    {
      icon: TrendingUp,
      title: 'Excellence',
      description: 'Celebrating outstanding achievements that set new standards and inspire others to excel.'
    }
  ];

  const partners = [
    { name: 'Global Tech Alliance', type: 'Technology Partner' },
    { name: 'Innovation Institute', type: 'Research Partner' },
    { name: 'Excellence Foundation', type: 'Strategic Partner' },
    { name: 'Digital Future Labs', type: 'Technology Partner' }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About eTuzo
            </h1>
            <p className="text-xl text-blue-100">
              A transparent, centralized platform revolutionizing how organizations manage awards and celebrate excellence
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold mb-6">
                <Target className="w-5 h-5" />
                Our Mission
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Democratizing Recognition and Celebrating Excellence
              </h2>
              <div className="prose text-gray-600 space-y-4">
                <p>
                  eTuzo was founded on the belief that recognition should be transparent, fair, and accessible to everyone. We provide a centralized platform where organizations can create, manage, and publicize their awards while maintaining complete control and transparency.
                </p>
                <p>
                  By combining public participation with expert evaluation, we ensure that winners truly represent excellence in their fields. Our platform removes barriers, reduces bias, and makes the award process more democratic and trustworthy.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
                <div className="text-4xl font-bold mb-2">24+</div>
                <div className="text-blue-100">Organizations</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
                <div className="text-4xl font-bold mb-2">127</div>
                <div className="text-purple-100">Active Awards</div>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-8 text-white">
                <div className="text-4xl font-bold mb-2">45K+</div>
                <div className="text-green-100">Participants</div>
              </div>
              <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-8 text-white">
                <div className="text-4xl font-bold mb-2">98%</div>
                <div className="text-amber-100">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                How eTuzo Works
              </h2>
              <p className="text-lg text-gray-600">
                A platform designed for organizations and participants
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    For Organizations
                  </h3>
                  <p className="text-gray-600">
                    Create and manage awards with complete control over categories, rules, timelines, and judging criteria. Our intuitive admin interface makes it easy to configure complex award structures while maintaining transparency.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    For Participants
                  </h3>
                  <p className="text-gray-600">
                    Discover awards relevant to your field, submit applications with all required materials, and track your progress through the evaluation process. Public voting allows community members to support their favorites.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    For Everyone
                  </h3>
                  <p className="text-gray-600">
                    Browse active awards, vote for nominees, and celebrate excellence across industries. Our platform makes recognition accessible, engaging, and meaningful for everyone involved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Governance & Oversight
            </h2>

            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Independent Oversight
                </h3>
                <p className="text-gray-600">
                  eTuzo operates under the guidance of an independent advisory board comprising industry leaders, academics, and ethics experts who ensure platform integrity and fairness.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Data Protection & Privacy
                </h3>
                <p className="text-gray-600">
                  We employ industry-leading security measures to protect user data. All voting is anonymous, and personal information is handled in strict compliance with international privacy regulations.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Anti-Fraud Measures
                </h3>
                <p className="text-gray-600">
                  Advanced verification systems, vote validation algorithms, and human oversight prevent vote manipulation and ensure every award maintains its integrity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Collaborating with leading organizations to advance excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {partner.name}
                </h3>
                <p className="text-sm text-gray-500">{partner.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join the eTuzo Community
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you're an organization looking to create awards or an individual ready to compete, we're here to support you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Get Started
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
