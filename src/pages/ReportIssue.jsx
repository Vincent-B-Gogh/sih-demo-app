import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card.jsx'
import IssueForm from '../components/IssueForm.jsx'
import { useIssues } from '../context/IssuesContext.jsx'

export default function ReportIssue() {
  const { addIssue } = useIssues()
  const navigate = useNavigate()
  const [showSuccess, setShowSuccess] = useState(false)

  function handleAdd(issue) {
    addIssue(issue)
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      navigate('/issues')
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="text-center py-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-sm font-semibold mb-4">
          <span className="text-lg">📝</span>
          Report Community Issues
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Help Improve Your Community
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Report issues in your neighborhood and help make your community a better place for everyone.
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-bounce-in">
          <div className="bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <div className="font-semibold">Issue Submitted Successfully!</div>
              <div className="text-sm opacity-90">Redirecting to issues list...</div>
            </div>
          </div>
        </div>
      )}

      {/* Form Card */}
      <Card 
        title="Report a New Issue" 
        icon="📝"
        variant="gradient"
        className="animate-slide-up"
      >
        <IssueForm onSubmit={handleAdd} />
      </Card>

      {/* Tips Section */}
      <Card 
        title="Tips for Better Reports" 
        icon="💡"
        variant="default"
        className="animate-slide-up"
        style={{ animationDelay: '0.2s' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-lg">📸</span>
              Be Specific
            </h4>
            <p className="text-sm text-gray-600">
              Provide clear, detailed descriptions. Include specific locations, landmarks, or addresses to help authorities locate the issue quickly.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-lg">⏰</span>
              Report Promptly
            </h4>
            <p className="text-sm text-gray-600">
              Report issues as soon as you notice them. Early reporting helps prevent problems from getting worse and ensures faster resolution.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-lg">🏷️</span>
              Choose Right Category
            </h4>
            <p className="text-sm text-gray-600">
              Select the most appropriate category for your issue. This helps route your report to the right department for faster processing.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-lg">📞</span>
              Follow Up
            </h4>
            <p className="text-sm text-gray-600">
              Check the status of your reports regularly. You can track progress and provide additional information if needed.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}


