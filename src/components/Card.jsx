export default function Card({ title, children, footer, variant = 'default', icon, className = '' }) {
  const cardVariants = {
    default: 'card',
    gradient: 'card-gradient',
    stats: 'card-stats'
  }

  return (
    <div className={`${cardVariants[variant]} ${className} animate-fade-in`}>
      {title && (
        <div className="p-6 border-b border-gray-100/50">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-sm">
                <span className="text-white text-lg">{icon}</span>
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-gray-800">{title}</h3>
              {variant === 'stats' && (
                <p className="text-sm text-gray-500 mt-1">Real-time data</p>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-t border-gray-100/50 text-sm text-gray-600 rounded-b-xl">
          {footer}
        </div>
      )}
    </div>
  )
}


