import { useEffect, useState } from 'react';
import { getApiBaseUrl } from '../utils/api';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadWorkouts() {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/workouts/`);
        if (!response.ok) {
          throw new Error('Unable to load workouts');
        }

        const payload = await response.json();
        const list = Array.isArray(payload) ? payload : payload.data ?? [];
        setWorkouts(list);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadWorkouts();
  }, []);

  if (loading) return <p className="text-muted">Loading workouts…</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <h2 className="h4 mb-3">Workouts</h2>
      <div className="row g-3">
        {workouts.map((workout, index) => (
          <div className="col-md-6" key={workout._id || `${workout.title}-${index}`}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h3 className="h6 fw-semibold">{workout.title}</h3>
                <p className="mb-1">Duration: {workout.duration} min</p>
                <p className="mb-0">Difficulty: {workout.difficulty}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
