import { Link, Route, Routes, BrowserRouter } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

function HomePage() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-5 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            A modern multi-tier fitness app for tracking workouts, teams, and progress.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <Link to="/users" className="btn btn-primary btn-lg">Browse users</Link>
            <Link to="/activities" className="btn btn-outline-secondary btn-lg">View activities</Link>
            <a href="http://localhost:8000/api/health" className="btn btn-outline-dark btn-lg">Check API health</a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h5 fw-semibold">Environment setup</h2>
              <p className="mb-2 text-muted">
                Define <code>VITE_CODESPACE_NAME</code> in <code>.env.local</code> for Codespaces URLs.
              </p>
              <p className="mb-0 text-muted">
                If it is unset, the app falls back to localhost for the API base URL.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">OctoFit Tracker</Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/users">Users</Link>
            <Link className="nav-link" to="/teams">Teams</Link>
            <Link className="nav-link" to="/activities">Activities</Link>
            <Link className="nav-link" to="/leaderboard">Leaderboard</Link>
            <Link className="nav-link" to="/workouts">Workouts</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
