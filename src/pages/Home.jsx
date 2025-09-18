import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

export default function Home() {
  const features = [
    {
      icon: '📝',
      title: 'Easy Reporting',
      description: 'Submit issues with details and location in seconds using our intuitive form.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '📊',
      title: 'Transparent Tracking',
      description: 'Follow issue status from Open to Resolved with real-time updates.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🤝',
      title: 'Community Impact',
      description: 'Harness the power of crowdsourcing to prioritize and resolve issues faster.',
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const stats = [
    { label: 'Issues Reported', value: '1,247', icon: '📋' },
    { label: 'Issues Resolved', value: '892', icon: '✅' },
    { label: 'Active Users', value: '3,456', icon: '👥' },
    { label: 'Cities Covered', value: '24', icon: '🏙️' }
  ]

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="relative text-center py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-sm font-semibold mb-6 animate-bounce-in">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Live Community Platform
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6 text-shadow">
              Fix Your Community,
              <span className="gradient-text block">One Issue at a Time</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Report civic issues quickly, track progress, and collaborate with your community to create a better living environment for everyone.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/report" className="btn text-lg px-8 py-4 animate-slide-up">
                <span className="mr-2">📝</span>
                Report an Issue
              </Link>
              <Link to="/issues" className="btn-secondary text-lg px-8 py-4 animate-slide-up">
                <span className="mr-2">👀</span>
                Browse Issues
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center animate-slide-up hover-lift p-4 rounded-xl" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center shadow-lg">
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose CrowdFix?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform makes community issue reporting simple, transparent, and effective.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              variant="gradient" 
              className="animate-slide-up hover-lift" 
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-center">
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-center text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of community members who are already using CrowdFix to improve their neighborhoods.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/report" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
              Start Reporting Issues
            </Link>
            <Link to="/issues" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Explore Community Issues
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}


