export default function IssueCard({ issue, onResolve }) {
  const categoryIcons = {
    'Road': '🛣️',
    'Sanitation': '🗑️',
    'Water': '💧',
    'Electricity': '⚡',
    'Safety': '🛡️'
  }

  const categoryColors = {
    'Road': 'from-blue-500 to-indigo-500',
    'Sanitation': 'from-green-500 to-emerald-500',
    'Water': 'from-cyan-500 to-blue-500',
    'Electricity': 'from-yellow-500 to-orange-500',
    'Safety': 'from-red-500 to-pink-500'
  }

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="card group hover:shadow-medium hover:shadow-glow transition-all duration-300 animate-fade-in">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${categoryColors[issue.category] || 'from-gray-500 to-gray-600'} flex items-center justify-center shadow-lg`}>
              <span className="text-white text-xl">{categoryIcons[issue.category] || '📋'}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`category-${issue.category.toLowerCase()} text-xs font-semibold`}>
                  {issue.category}
                </span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-500">{getTimeAgo(issue.createdAt)}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                {issue.title}
              </h3>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`status-${issue.status.toLowerCase()} text-xs font-semibold`}>
              {issue.status}
            </span>
            {issue.status !== 'Resolved' && (
              <button 
                className="btn-success text-xs px-3 py-1"
                onClick={() => onResolve?.(issue.id)}
              >
                Resolve
              </button>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
          {issue.description}
        </p>

        {/* Location */}
        {issue.location && (
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <span className="text-lg">📍</span>
            <span>{issue.location}</span>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>ID: {issue.id.slice(0, 8)}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
              View Details
            </button>
            <button className="text-xs text-gray-500 hover:text-gray-700">
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


