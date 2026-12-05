import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const FILTERS = ['ALL', 'EASY', 'MEDIUM', 'HARD'];

export default function Problems() {
  const [problems, setProblems] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [solvedIds, setSolvedIds] = useState(new Set());

  useEffect(() => {
    api.get('/problems').then(r => setProblems(r.data));
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.id) {
      api.get(`/users/${user.id}/profile`).then(r => {
        const ids = new Set(r.data.recentSubmissions.filter(s => s.status === 'ACCEPTED').map(s => s.problemId));
        setSolvedIds(ids);
      }).catch(() => {});
    }
  }, []);

  const filtered = problems.filter(p => {
    const matchDiff = filter === 'ALL' || p.difficulty === filter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchDiff && matchSearch;
  });

  const counts = {
    EASY: problems.filter(p => p.difficulty === 'EASY').length,
    MEDIUM: problems.filter(p => p.difficulty === 'MEDIUM').length,
    HARD: problems.filter(p => p.difficulty === 'HARD').length,
  };

  const badgeClass = { EASY: 'badge-easy', MEDIUM: 'badge-medium', HARD: 'badge-hard' };

  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <h1>Master Coding<br />One Problem at a Time</h1>
        <p>Practice with {problems.length}+ curated problems across all difficulty levels</p>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">{counts.EASY}</div>
            <div className="stat-label" style={{ color: '#00e676' }}>Easy</div>
          </div>
          <div className="stat-item">
            <div className="stat-number" style={{ background: 'linear-gradient(135deg,#ffab00,#ff6d00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{counts.MEDIUM}</div>
            <div className="stat-label" style={{ color: '#ffab00' }}>Medium</div>
          </div>
          <div className="stat-item">
            <div className="stat-number" style={{ background: 'linear-gradient(135deg,#ff1744,#f50057)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{counts.HARD}</div>
            <div className="stat-label" style={{ color: '#ff1744' }}>Hard</div>
          </div>
        </div>
      </div>

      {/* Problems List */}
      <div className="problems-container">
        <div className="problems-header">
          <div className="problems-title">Problems</div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <input
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #2a2a4a', borderRadius: '8px', padding: '0.4rem 0.8rem', color: '#e0e0ff', outline: 'none', fontSize: '0.85rem' }}
              placeholder="🔍 Search problems..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="filter-tabs">
              {FILTERS.map(f => (
                <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="problems-table fade-in">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Difficulty</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={p.id}>
                  <td className="problem-number">{i + 1}</td>
                  <td>
                    <Link to={`/problems/${p.id}`} className="problem-title-link">
                      {solvedIds.has(p.id) && <span style={{ color: '#00e676', marginRight: '0.5rem' }}>✓</span>}
                      {p.title}
                    </Link>
                  </td>
                  <td><span className={badgeClass[p.difficulty]}>{p.difficulty}</span></td>
                  <td><Link to={`/problems/${p.id}`} className="solve-btn">Solve →</Link></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} style={{ textAlign: 'center', color: '#8888aa', padding: '2rem' }}>No problems found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
