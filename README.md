# CrowdFix — Crowdsourced Issue Reporting & Resolution System

A simple, modern frontend prototype built with React + Vite and TailwindCSS. Users can report issues, browse issues, and admins can view a basic dashboard. No backend required.

## Tech
- React 18 (JavaScript, no TypeScript)
- Vite 5
- TailwindCSS 3
- React Router v6

## Quick Start

1. Install dependencies
```bash
npm install
```

2. Start dev server
```bash
npm run dev
```

The app will open on `http://localhost:5173`.

## Mock Admin Login
- Email: `admin@example.com`
- Password: `password123`

## Features
- Sidebar + Topbar layout
- Pages: Home, Report Issue, Issues List, Admin Dashboard, Admin Login
- Mock issues data in `src/data/mock-issues.json`
- Local state for adding and resolving issues on the client
- Responsive Tailwind design: cards, buttons, grid

## Project Structure
```
src/
  main.jsx
  index.css
  App.jsx
  components/
    Navbar.jsx
    Sidebar.jsx
    Card.jsx
    IssueForm.jsx
    IssueCard.jsx
  pages/
    Home.jsx
    ReportIssue.jsx
    Issues.jsx
    AdminDashboard.jsx
    AdminLogin.jsx
  context/
    IssuesContext.jsx
  data/
    mock-issues.json
```

## Notes
- This is a prototype; data is not persisted. Refresh resets to mock data for listing and dashboard.
- Keep it simple—no charts, CI/CD, or TypeScript.
