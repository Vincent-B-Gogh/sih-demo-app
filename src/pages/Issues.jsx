import { useState, useMemo } from 'react'
import IssueCard from '../components/IssueCard.jsx'
import { useIssues } from '../context/IssuesContext.jsx'

export default function Issues() {
  const { issues, resolveIssue } = useIssues()
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  const categories = ['all', 'Road', 'Sanitation', 'Water', 'Electricity', 'Safety']
  const statuses = ['all', 'Open', 'Resolved']

  const filteredAndSortedIssues = useMemo(() => {
    let filtered = issues

    // Filter by category
    if (filter !== 'all') {
      filtered = filtered.filter(issue => issue.category === filter)
    }

    // Sort issues
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt)
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt)
        case 'status':
          return a.status.localeCompare(b.status)
        default:
          return 0
      }
    })

    return filtered
  }, [issues, filter, sortBy])

  const stats = useMemo(() => {
    const total = issues.length
    const open = issues.filter(i => i.status === 'Open').length
    const resolved = issues.filter(i => i.status === 'Resolved').length
    return { total, open, resolved }
  }, [issues])

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center py-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-sm font-semibold mb-4">
          <span className="text-lg">📋</span>
          Community Issues
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Browse & Track Issues
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          View all community issues, track their progress, and help resolve them.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <span className="text-white text-xl">📋</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-900">{stats.total}</div>
              <div className="text-sm text-blue-700">Total Issues</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-xl p-6 border border-yellow-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
              <span className="text-white text-xl">⏳</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-900">{stats.open}</div>
              <div className="text-sm text-yellow-700">Open Issues</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-6 border border-green-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <span className="text-white text-xl">✅</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-900">{stats.resolved}</div>
              <div className="text-sm text-green-700">Resolved Issues</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-100 hover:shadow-medium transition-all duration-300">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Category Filter */}
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Filter by Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    filter === category
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category === 'all' ? 'All Categories' : category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Filter */}
          <div className="lg:w-48">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Sort by</label>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="w-full input"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="status">Status</option>
            </select>
          </div>
        </div>
      </div>

      {/* Issues Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">
            {filteredAndSortedIssues.length} Issue{filteredAndSortedIssues.length !== 1 ? 's' : ''} Found
          </h2>
          <div className="text-sm text-gray-500">
            {filter !== 'all' && `Filtered by: ${filter}`}
          </div>
        </div>
        
        {filteredAndSortedIssues.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No Issues Found</h3>
            <p className="text-gray-600">Try adjusting your filters or check back later for new issues.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAndSortedIssues.map((issue, index) => (
              <div key={issue.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <IssueCard issue={issue} onResolve={resolveIssue} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


