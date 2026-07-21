import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadUsers() {
      try {
        const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
        const apiUrl = codespaceName
          ? `https://${codespaceName}-8000.app.github.dev/api/users/`
          : getApiUrl('/api/users/');
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error('Unable to load users');
        }

        const payload = await response.json();
        const list = Array.isArray(payload) ? payload : payload.data ?? [];
        setUsers(list);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  if (loading) return <p className="text-muted">Loading users…</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <h2 className="h4 mb-3">Users</h2>
      <div className="row g-3">
        {users.map((user, index) => (
          <div className="col-md-6" key={user._id || `${user.name}-${index}`}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h3 className="h6 fw-semibold">{user.name}</h3>
                <p className="mb-1">Email: {user.email}</p>
                <p className="mb-0">Role: {user.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
