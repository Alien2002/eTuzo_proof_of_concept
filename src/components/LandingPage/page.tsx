import { useState } from 'react';
import { Award, Building2, Trophy, Users, TrendingUp, Menu, X, Mail, Twitter, Linkedin, Github } from 'lucide-react';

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

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-xl text-gray-900 hidden sm:block">
                eTuzo
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-blue-600">Home</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">How to Vote</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">How to Compete</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">About Us</a>
            </nav>

            {/* User Profile */}
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-medium hover:scale-105 transition-transform">
                JD
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t border-gray-200">
              <a href="#" className="block px-4 py-3 text-sm font-medium text-blue-600 bg-blue-50">Home</a>
              <a href="#" className="block px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50">How to Vote</a>
              <a href="#" className="block px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50">How to Compete</a>
              <a href="#" className="block px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50">About Us</a>
            </nav>
          )}
        </div>
      </header>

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
              <div
                key={org.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all group cursor-pointer"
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
              </div>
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

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold text-xl text-white">
                  eTuzo
                </span>
              </div>
              <p className="text-sm text-gray-400">
                A transparent platform for managing awards and celebrating excellence across organizations.
              </p>
            </div>

            {/* Platform */}
            <div>
              <h3 className="font-semibold text-white mb-4">Platform</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Organizations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Active Awards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Past Winners</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Report Issue</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} eTuzo. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}