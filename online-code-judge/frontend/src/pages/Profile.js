import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { getUser } from '../services/authService';

const statusStyle = {
  ACCEPTED:      { color: '#00e676', bg: 'rgba(0,230,118,0.1)',   border: 'rgba(0,230,118,0.3)',   icon: '✅' },
  WRONG_ANSWER:  { color: '#ffab00', bg: 'rgba(255,171,0,0.1)',   border: 'rgba(255,171,0,0.3)',   icon: '❌' },
  RUNTIME_ERROR: { color: '#ff1744', bg: 'rgba(255,23,68,0.1)',   border: 'rgba(255,23,68,0.3)',   icon: '💥' },
  COMPILE_ERROR: { color: '#ff6d00', bg: 'rgba(255,109,0,0.1)',   border: 'rgba(255,109,0,0.3)',   icon: '🔧' },
  PENDING:       { color: '#8888aa', bg: 'rgba(136,136,170,0.1)', border: 'rgba(136,136,170,0.3)', icon: '⏳' },
};

function StatCard({ label, value, color, gradient }) {
  return (
    <div style={{
      background: 'var(--card-bg)',
      border: '1px solid var(--card-border)',
      borderRadius: '16px',
      padding: '1.5rem',
      textAlign: 'center',
      flex: 1,
      minWidth: '130px',
      transition: 'transform 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{
        fontSize: '2.2rem',
        fontWeight: 800,
        background: gradient || `linear-gradient(135deg, ${color}, ${color}aa)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>{value}</div>
      <div style={{ color: '#8888aa', fontSize: '0.8rem', marginTop: '0.3rem', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = getUser();

  useEffect(() => {
    if (!user?.id) return;
    api.get(`/users/${user.id}/profile`)
      .then(r => setProfile(r.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
      <div className="loading-pulse" style={{ color: '#6c63ff', fontSize: '1.2rem' }}>Loading profile...</div>
    </div>
  );

  if (!profile) return (
    <div style={{ textAlign: 'center', marginTop: '4rem', color: '#8888aa' }}>Failed to load profile.</div>
  );

  const accuracy = profile.totalSubmissions > 0
    ? Math.round((profile.accepted / profile.totalSubmissions) * 100)
    : 0;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>

      {/* Profile Header */}
      <div style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--card-border)',
        borderRadius: '20px',
        padding: '2rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
        flexWrap: 'wrap',
      }}>
        {/* Avatar */}
        <div style={{
          width: '90px', height: '90px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #6c63ff, #f50057)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2.5rem', fontWeight: 800, color: 'white', flexShrink: 0,
          boxShadow: '0 0 30px rgba(108,99,255,0.4)',
        }}>
          {profile.username[0].toUpperCase()}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, background: 'linear-gradient(135deg,#6c63ff,#f50057)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {profile.username}
          </div>
          <div style={{ color: '#8888aa', fontSize: '0.9rem', marginTop: '0.2rem' }}>{profile.email}</div>
          <div style={{ display: 'flex', gap: '0.8rem', marginTop: '0.8rem', flexWrap: 'wrap' }}>
            <span style={{ background: 'rgba(108,99,255,0.15)', color: '#a89cff', border: '1px solid rgba(108,99,255,0.3)', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>
              {profile.role}
            </span>
            <span style={{ background: 'rgba(0,230,118,0.1)', color: '#00e676', border: '1px solid rgba(0,230,118,0.3)', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>
              🗓 Joined {new Date(profile.joinedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Accuracy Ring */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(135deg,#00e676,#00b0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {accuracy}%
          </div>
          <div style={{ color: '#8888aa', fontSize: '0.8rem' }}>Accuracy</div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <StatCard label="Problems Solved" value={profile.solvedCount} gradient="linear-gradient(135deg,#6c63ff,#f50057)" />
        <StatCard label="Total Submissions" value={profile.totalSubmissions} gradient="linear-gradient(135deg,#00b0ff,#00e676)" />
        <StatCard label="Accepted" value={profile.accepted} color="#00e676" />
        <StatCard label="Wrong Answer" value={profile.wrongAnswer} color="#ffab00" />
        <StatCard label="Runtime Error" value={profile.runtimeError} color="#ff1744" />
        <StatCard label="Compile Error" value={profile.compileError} color="#ff6d00" />
      </div>

      {/* Recent Submissions */}
      <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ padding: '1.2rem 1.5rem', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, background: 'linear-gradient(135deg,#6c63ff,#f50057)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Recent Submissions
          </div>
          <span style={{ color: '#8888aa', fontSize: '0.8rem' }}>{profile.recentSubmissions.length} shown</span>
        </div>

        {profile.recentSubmissions.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#8888aa' }}>
            No submissions yet. <Link to="/problems" style={{ color: '#6c63ff' }}>Start solving!</Link>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(108,99,255,0.08)' }}>
                {['Problem', 'Language', 'Status', 'Time'].map(h => (
                  <th key={h} style={{ padding: '0.8rem 1.2rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#8888aa' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {profile.recentSubmissions.map((s, i) => {
                const st = statusStyle[s.status] || statusStyle.PENDING;
                return (
                  <tr key={s.id} style={{ borderBottom: '1px solid rgba(42,42,74,0.5)', transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(108,99,255,0.05)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '0.9rem 1.2rem' }}>
                      <Link to={`/problems/${s.problemId}`} style={{ color: '#e0e0ff', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem' }}
                        onMouseEnter={e => e.target.style.color = '#6c63ff'}
                        onMouseLeave={e => e.target.style.color = '#e0e0ff'}
                      >
                        {s.problemTitle}
                      </Link>
                    </td>
                    <td style={{ padding: '0.9rem 1.2rem' }}>
                      <span style={{ background: 'rgba(255,255,255,0.05)', color: '#8888aa', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.8rem', fontFamily: 'Fira Code, monospace' }}>
                        {s.language}
                      </span>
                    </td>
                    <td style={{ padding: '0.9rem 1.2rem' }}>
                      <span style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}`, padding: '0.25rem 0.7rem', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600 }}>
                        {st.icon} {s.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td style={{ padding: '0.9rem 1.2rem', color: '#8888aa', fontSize: '0.82rem' }}>
                      {new Date(s.submittedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
