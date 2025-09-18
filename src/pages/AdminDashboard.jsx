import { useMemo } from 'react'
import Card from '../components/Card.jsx'
import { useIssues } from '../context/IssuesContext.jsx'

export default function AdminDashboard() {
  const { issues } = useIssues()

  const stats = useMemo(() => {
    const total = issues.length
    const open = issues.filter(i => i.status === 'Open').length
    const resolved = issues.filter(i => i.status === 'Resolved').length
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0
    
    // Category breakdown
    const categoryStats = issues.reduce((acc, issue) => {
      acc[issue.category] = (acc[issue.category] || 0) + 1
      return acc
    }, {})
    
    // Recent activity (last 7 days)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const recentIssues = issues.filter(issue => new Date(issue.createdAt) > weekAgo).length
    
    return { total, open, resolved, resolutionRate, categoryStats, recentIssues }
  }, [issues])

  const recentIssues = useMemo(() => {
    return issues
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 8)
  }, [issues])

  const categoryIcons = {
    'Road': '🛣️',
    'Sanitation': '🗑️',
    'Water': '💧',
    'Electricity': '⚡',
    'Safety': '🛡️'
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center py-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-semibold mb-4">
          <span className="text-lg">⚙️</span>
          Admin Dashboard
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          System Overview
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Monitor community issues, track resolution progress, and manage the platform.
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" icon="📊" title="Total Issues" className="animate-slide-up">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{stats.total}</div>
            <div className="text-sm text-gray-600">All time issues</div>
            <div className="mt-3 text-xs text-green-600 font-semibold">
              +{stats.recentIssues} this week
            </div>
          </div>
        </Card>

        <Card variant="stats" icon="⏳" title="Open Issues" className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600 mb-2">{stats.open}</div>
            <div className="text-sm text-gray-600">Pending resolution</div>
            <div className="mt-3 text-xs text-yellow-600 font-semibold">
              {stats.total > 0 ? Math.round((stats.open / stats.total) * 100) : 0}% of total
            </div>
          </div>
        </Card>

        <Card variant="stats" icon="✅" title="Resolved" className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">{stats.resolved}</div>
            <div className="text-sm text-gray-600">Successfully resolved</div>
            <div className="mt-3 text-xs text-green-600 font-semibold">
              {stats.resolutionRate}% resolution rate
            </div>
          </div>
        </Card>

        <Card variant="stats" icon="📈" title="Performance" className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">{stats.resolutionRate}%</div>
            <div className="text-sm text-gray-600">Resolution rate</div>
            <div className="mt-3 text-xs text-purple-600 font-semibold">
              {stats.resolutionRate >= 80 ? 'Excellent' : stats.resolutionRate >= 60 ? 'Good' : 'Needs improvement'}
            </div>
          </div>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card title="Issues by Category" icon="📊" variant="gradient" className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(stats.categoryStats).map(([category, count]) => (
            <div key={category} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white text-lg">{categoryIcons[category] || '📋'}</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{category}</div>
                  <div className="text-2xl font-bold text-gray-900">{count}</div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${stats.total > 0 ? (count / stats.total) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Issues */}
      <Card title="Recent Issues" icon="🕒" variant="default" className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <div className="space-y-4">
          {recentIssues.map((issue, index) => (
            <div key={issue.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white text-lg">{categoryIcons[issue.category] || '📋'}</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{issue.title}</div>
                  <div className="text-sm text-gray-600">{issue.category} • {issue.location || 'No location'}</div>
                  <div className="text-xs text-gray-500">{new Date(issue.createdAt).toLocaleDateString()}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`status-${issue.status.toLowerCase()} text-xs font-semibold`}>
                  {issue.status}
                </span>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card title="Quick Actions" icon="⚡" variant="default" className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-md transition-all duration-200 text-left">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📊</span>
              <div className="font-semibold text-blue-800">Generate Report</div>
            </div>
            <div className="text-sm text-blue-600">Export detailed analytics</div>
          </button>
          
          <button className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-md transition-all duration-200 text-left">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📧</span>
              <div className="font-semibold text-green-800">Send Updates</div>
            </div>
            <div className="text-sm text-green-600">Notify users of progress</div>
          </button>
          
          <button className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-md transition-all duration-200 text-left">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">⚙️</span>
              <div className="font-semibold text-purple-800">System Settings</div>
            </div>
            <div className="text-sm text-purple-600">Configure platform options</div>
          </button>
        </div>
      </Card>
    </div>
  )
}


