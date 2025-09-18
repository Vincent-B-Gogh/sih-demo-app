import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Home', icon: '🏠', description: 'Dashboard overview' },
  { path: '/report', label: 'Report Issue', icon: '📝', description: 'Submit new issue' },
  { path: '/issues', label: 'Browse Issues', icon: '📋', description: 'View all issues' },
  { path: '/admin', label: 'Admin Panel', icon: '⚙️', description: 'Manage system' }
]

const linkClasses = ({ isActive }) =>
  `group flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
    isActive 
      ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm border border-blue-200' 
      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
  }`

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-72 border-r border-gray-200/50 bg-gradient-to-b from-white to-gray-50/50 backdrop-blur-sm">
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-2">Navigation</h2>
          <p className="text-sm text-gray-500">Quick access to all features</p>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClasses}>
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 group-hover:bg-blue-100 transition-colors">
                <span className="text-base">{item.icon}</span>
              </div>
              <div className="flex-1">
                <div className="font-semibold">{item.label}</div>
                <div className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors">
                  {item.description}
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-blue-400 transition-colors"></div>
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-white text-sm">💡</span>
            </div>
            <div className="font-semibold text-gray-800">Quick Tip</div>
          </div>
          <p className="text-sm text-gray-600">
            Use the report feature to quickly submit community issues and track their resolution progress.
          </p>
        </div>
      </div>
    </aside>
  )
}


