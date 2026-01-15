import { FileText, Upload, CheckCircle, Award, Calendar, Users, AlertCircle } from 'lucide-react';

export function HowToCompete() {
  const steps = [
    {
      number: 1,
      icon: Users,
      title: 'Check Eligibility',
      description: 'Review the award\'s eligibility criteria to ensure you qualify. Each award has specific requirements regarding industry, geography, timeline, and qualifications.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: 2,
      icon: FileText,
      title: 'Prepare Your Application',
      description: 'Gather all required documents, case studies, and supporting materials. Most awards require detailed information about your work, achievements, and impact.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      number: 3,
      icon: Upload,
      title: 'Submit Application',
      description: 'Complete the online application form before the deadline. Include all required attachments and ensure all information is accurate and complete.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      number: 4,
      icon: Award,
      title: 'Await Evaluation',
      description: 'Your application will be reviewed by judges and may be put to public vote. Winners are selected based on the award\'s specific criteria and process.',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const requirements = [
    {
      category: 'Personal Information',
      items: [
        'Full name and contact details',
        'Professional bio or organization profile',
        'Social media or website links (if applicable)'
      ]
    },
    {
      category: 'Achievement Documentation',
      items: [
        'Detailed description of your work or innovation',
        'Timeline of development and implementation',
        'Evidence of impact and results'
      ]
    },
    {
      category: 'Supporting Materials',
      items: [
        'Case studies or white papers',
        'Photos, videos, or demonstrations',
        'Letters of recommendation (if required)',
        'Financial or performance data (if applicable)'
      ]
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              How to Compete
            </h1>
            <p className="text-xl text-purple-100">
              Turn your achievements into recognition. Learn how to apply for awards and showcase your excellence to the world.
            </p>
          </div>
        </div>
      </section>

      {/* Application Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Application Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these steps to submit your award application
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

      {/* Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Typical Application Requirements
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What you'll need to prepare for most award applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {requirements.map((req, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {req.category}
                </h3>
                <ul className="space-y-3">
                  {req.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Tips */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Calendar className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">Important Timelines</h2>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Application Period</h3>
                <p className="text-gray-700">
                  Most awards have application windows lasting 4-8 weeks. Pay close attention to opening and closing dates - late submissions are typically not accepted.
                </p>
              </div>

              <div className="p-6 bg-purple-50 border border-purple-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Review Process</h3>
                <p className="text-gray-700">
                  After applications close, expect 2-4 weeks for initial review. Shortlisted candidates may be contacted for additional information or interviews.
                </p>
              </div>

              <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Voting & Judging</h3>
                <p className="text-gray-700">
                  Public voting periods typically last 2-3 weeks, while expert judging may occur simultaneously or afterward depending on the award's structure.
                </p>
              </div>

              <div className="p-6 bg-amber-50 border border-amber-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Results Announcement</h3>
                <p className="text-gray-700">
                  Winners are usually announced 2-4 weeks after voting closes. All applicants are notified of results via email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Tips for a Strong Application
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Be Specific',
                  description: 'Provide concrete examples, metrics, and evidence of your achievements rather than general statements.',
                  icon: FileText
                },
                {
                  title: 'Tell a Story',
                  description: 'Help judges understand your journey, challenges overcome, and the impact of your work.',
                  icon: Users
                },
                {
                  title: 'Follow Guidelines',
                  description: 'Carefully read all requirements and ensure your application addresses each criterion.',
                  icon: CheckCircle
                },
                {
                  title: 'Proofread Everything',
                  description: 'Review your application multiple times and consider having someone else check it too.',
                  icon: AlertCircle
                }
              ].map((tip, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-6 bg-white border border-gray-200 rounded-lg"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <tip.icon className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{tip.title}</h3>
                    <p className="text-sm text-gray-600">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Apply?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Browse open awards and submit your application today
          </p>
          <button className="px-8 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
            View Open Awards
          </button>
        </div>
      </section>
    </div>
  );
}
