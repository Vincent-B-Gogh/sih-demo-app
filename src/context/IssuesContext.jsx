import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import mockIssues from '../data/mock-issues.json'

const IssuesContext = createContext(null)

export function IssuesProvider({ children }) {
  const [issues, setIssues] = useState([])

  useEffect(() => {
    setIssues(mockIssues)
  }, [])

  function addIssue(issue) {
    setIssues(prev => [issue, ...prev])
  }

  function resolveIssue(id) {
    setIssues(prev => prev.map(i => (i.id === id ? { ...i, status: 'Resolved' } : i)))
  }

  const value = useMemo(() => ({ issues, addIssue, resolveIssue }), [issues])

  return <IssuesContext.Provider value={value}>{children}</IssuesContext.Provider>
}

export function useIssues() {
  const ctx = useContext(IssuesContext)
  if (!ctx) throw new Error('useIssues must be used within IssuesProvider')
  return ctx
}


