import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Home from './pages/Home.jsx'
import ReportIssue from './pages/ReportIssue.jsx'
import Issues from './pages/Issues.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import { useState } from 'react'
import { IssuesProvider } from './context/IssuesContext.jsx'

function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 to-blue-50/30">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="p-4 lg:p-8 flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false)

  return (
    <IssuesProvider>
      <Routes>
        <Route
        path="/admin/login"
        element={<AdminLogin onLogin={() => setIsAdmin(true)} />}
      />

        <Route
        path="/admin"
        element={
          isAdmin ? (
            <AppLayout>
              <AdminDashboard />
            </AppLayout>
          ) : (
            <Navigate to="/admin/login" replace />
          )
        }
      />

        <Route
        path="/"
        element={
          <AppLayout>
            <Home />
          </AppLayout>
        }
      />
        <Route
        path="/report"
        element={
          <AppLayout>
            <ReportIssue />
          </AppLayout>
        }
      />
        <Route
        path="/issues"
        element={
          <AppLayout>
            <Issues />
          </AppLayout>
        }
      />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </IssuesProvider>
  )
}


