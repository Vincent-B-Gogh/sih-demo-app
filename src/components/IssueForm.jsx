import { useState } from 'react'

const categories = [
  { value: 'Road', label: 'Road & Infrastructure', icon: '🛣️', color: 'from-blue-500 to-indigo-500' },
  { value: 'Sanitation', label: 'Sanitation & Waste', icon: '🗑️', color: 'from-green-500 to-emerald-500' },
  { value: 'Water', label: 'Water Supply', icon: '💧', color: 'from-cyan-500 to-blue-500' },
  { value: 'Electricity', label: 'Power & Electricity', icon: '⚡', color: 'from-yellow-500 to-orange-500' },
  { value: 'Safety', label: 'Safety & Security', icon: '🛡️', color: 'from-red-500 to-pink-500' }
]

export default function IssueForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Road')
  const [location, setLocation] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      const issue = {
        id: crypto.randomUUID(),
        title,
        description,
        category,
        location,
        status: 'Open',
        createdAt: new Date().toISOString()
      }
      onSubmit?.(issue)
      setTitle('')
      setDescription('')
      setCategory('Road')
      setLocation('')
      setIsSubmitting(false)
    }, 1000)
  }

  const selectedCategory = categories.find(cat => cat.value === category)

  return (
    <div className="animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title Field */}
        <div className="space-y-2">
          <label className="label flex items-center gap-2">
            <span className="text-lg">📝</span>
            Issue Title
          </label>
          <input 
            className="input" 
            value={title} 
            onChange={e => setTitle(e.target.value)} 
            placeholder="Brief description of the issue (e.g., Pothole on Main Street)"
            required
          />
          <p className="text-xs text-gray-500">Keep it concise but descriptive</p>
        </div>

        {/* Description Field */}
        <div className="space-y-2">
          <label className="label flex items-center gap-2">
            <span className="text-lg">📋</span>
            Detailed Description
          </label>
          <textarea 
            className="input min-h-[120px] resize-none" 
            value={description} 
            onChange={e => setDescription(e.target.value)} 
            placeholder="Provide detailed information about the issue. Include any relevant details that would help authorities understand and address the problem."
            required
          />
          <p className="text-xs text-gray-500">The more details you provide, the better we can help</p>
        </div>

        {/* Category Selection */}
        <div className="space-y-3">
          <label className="label flex items-center gap-2">
            <span className="text-lg">🏷️</span>
            Category
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  category === cat.value
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                    <span className="text-white text-lg">{cat.icon}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{cat.label}</div>
                    <div className="text-xs text-gray-500">{cat.value}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Location Field */}
        <div className="space-y-2">
          <label className="label flex items-center gap-2">
            <span className="text-lg">📍</span>
            Location
          </label>
          <input 
            className="input" 
            value={location} 
            onChange={e => setLocation(e.target.value)} 
            placeholder="Street name, area, landmark, or specific address"
          />
          <p className="text-xs text-gray-500">Help us locate the issue precisely</p>
        </div>

        {/* Preview Card */}
        {title && description && (
          <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 animate-slide-up">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <span>👀</span>
              Preview
            </h4>
            <div className="space-y-2 text-sm">
              <div><strong>Title:</strong> {title}</div>
              <div><strong>Category:</strong> {selectedCategory?.label}</div>
              {location && <div><strong>Location:</strong> {location}</div>}
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <button 
            type="submit" 
            disabled={!title.trim() || !description.trim() || isSubmitting}
            className="btn text-lg px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : (
              <>
                <span className="mr-2">🚀</span>
                Submit Issue
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}


