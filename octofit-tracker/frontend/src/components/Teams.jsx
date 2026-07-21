import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/api';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTeams() {
      try {
        const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
        const apiUrl = codespaceName
          ? `https://${codespaceName}-8000.app.github.dev/api/teams/`
          : getApiUrl('/api/teams/');
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error('Unable to load teams');
        }

        const payload = await response.json();
        const list = Array.isArray(payload) ? payload : payload.data ?? [];
        setTeams(list);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTeams();
  }, []);

  if (loading) return <p className="text-muted">Loading teams…</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <h2 className="h4 mb-3">Teams</h2>
      <div className="row g-3">
        {teams.map((team, index) => (
          <div className="col-md-6" key={team._id || `${team.name}-${index}`}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h3 className="h6 fw-semibold">{team.name}</h3>
                <p className="mb-1">Members: {team.members}</p>
                <p className="mb-0">Captain: {team.captain}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
