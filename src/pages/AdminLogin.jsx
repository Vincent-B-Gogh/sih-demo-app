import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card.jsx'

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    // Simulate API call
    setTimeout(() => {
      if (email === 'admin@example.com' && password === 'password123') {
        onLogin?.()
        navigate('/admin')
      } else {
        setError('Invalid credentials. Please check your email and password.')
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-md animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">CF</span>
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold gradient-text">CrowdFix</h1>
              <p className="text-sm text-gray-500">Admin Portal</p>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Sign in to access the admin dashboard</p>
        </div>

        {/* Login Form */}
        <Card variant="gradient" className="animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="label flex items-center gap-2">
                <span className="text-lg">📧</span>
                Email Address
              </label>
              <input 
                className="input" 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="admin@example.com"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="label flex items-center gap-2">
                <span className="text-lg">🔒</span>
                Password
              </label>
              <input 
                className="input" 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="Enter your password"
                required
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg animate-bounce-in">
                <div className="flex items-center gap-2">
                  <span className="text-red-500 text-lg">⚠️</span>
                  <div className="text-sm text-red-700">{error}</div>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="btn w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing In...
                </>
              ) : (
                <>
                  <span className="mr-2">🚀</span>
                  Sign In to Dashboard
                </>
              )}
            </button>
          </form>
        </Card>

        {/* Demo Credentials */}
        <Card variant="default" className="mt-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="text-center">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center justify-center gap-2">
              <span className="text-lg">🔑</span>
              Demo Credentials
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Email:</span>
                <code className="bg-white px-2 py-1 rounded text-blue-600 font-mono">admin@example.com</code>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Password:</span>
                <code className="bg-white px-2 py-1 rounded text-blue-600 font-mono">password123</code>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Use these credentials to access the admin dashboard
            </p>
          </div>
        </Card>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="text-center p-4 bg-white rounded-xl shadow-soft border border-gray-100 hover:shadow-medium transition-all duration-300">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <span className="text-white text-xl">📊</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">Analytics</h4>
            <p className="text-xs text-gray-600">Track issue resolution metrics</p>
          </div>
          <div className="text-center p-4 bg-white rounded-xl shadow-soft border border-gray-100 hover:shadow-medium transition-all duration-300">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
              <span className="text-white text-xl">⚙️</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">Management</h4>
            <p className="text-xs text-gray-600">Manage community issues</p>
          </div>
          <div className="text-center p-4 bg-white rounded-xl shadow-soft border border-gray-100 hover:shadow-medium transition-all duration-300">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-xl">🔧</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">Tools</h4>
            <p className="text-xs text-gray-600">Access admin tools</p>
          </div>
        </div>
      </div>
    </div>
  )
}


