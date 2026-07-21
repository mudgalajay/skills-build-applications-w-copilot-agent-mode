import { Link, Route, Routes, BrowserRouter } from 'react-router-dom'

function HomePage() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-5 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            A modern multi-tier fitness app for tracking workouts, teams, and progress.
          </p>
          <div className="d-flex gap-3">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Explore dashboard
            </Link>
            <a href="http://localhost:8000/api/health" className="btn btn-outline-secondary btn-lg">
              Check API health
            </a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h5 fw-semibold">What’s ready</h2>
              <ul className="mb-0 mt-3">
                <li>React 19 + Vite frontend</li>
                <li>Express + TypeScript backend</li>
                <li>Mongoose connection for MongoDB</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DashboardPage() {
  return (
    <div className="container py-5">
      <h1 className="display-6 fw-semibold">Dashboard</h1>
      <p className="text-muted">Your workout and team insights will appear here.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            OctoFit Tracker
          </Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
