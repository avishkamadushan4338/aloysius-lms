import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import campusUrl from '../assets/campus.webp';
import { Crest, Wordmark } from '../components/Brand';
import { useAuth } from '../lib/auth';
import './login.css';

export default function Login() {
  const { session, signIn } = useAuth();
  const navigate = useNavigate();
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [help, setHelp] = useState(false);

  if (session) return <Navigate to={session.portal === 'staff' ? '/staff' : '/student'} replace />;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = signIn(id, password, remember);
    if (!r.ok) setError(r.error);
    else navigate(r.session.portal === 'staff' ? '/staff' : '/student', { replace: true });
  };

  return (
    <div className="login" data-theme="light">
      <img className="login-bg" src={campusUrl} alt="" />
      <div className="login-shade" />
      <form className="login-card" onSubmit={submit} noValidate>
        <div className="login-brand">
          <Crest size={76} alt="St. Aloysius' College crest" />
          <div className="login-rule" />
          <div className="stack gap-4">
            <Wordmark size={52} color="#0A2E0F" />
            <span className="login-school">ST. ALOYSIUS' COLLEGE · GALLE</span>
          </div>
        </div>

        <div className="stack gap-4" style={{ alignItems: 'center', textAlign: 'center' }}>
          <h1 className="login-title">Sign in</h1>
          <span className="login-sub">Illuminate your learning.</span>
        </div>

        <div className="stack gap-16">
          <label className="field">
            <span>
              Index number or school email <em>*</em>
            </span>
            <input
              className="login-input"
              value={id}
              onChange={(e) => {
                setId(e.target.value);
                setError('');
              }}
              placeholder="e.g. SAC/2016/0472"
              autoComplete="username"
              autoFocus
              required
            />
          </label>
          <label className="field">
            <span className="row between">
              <span>
                Password <em>*</em>
              </span>
              <button type="button" className="login-link" onClick={() => setHelp(true)}>
                Forgot password?
              </button>
            </span>
            <input
              className="login-input"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Password"
              autoComplete="current-password"
              required
            />
          </label>
          <label className="row gap-10 login-remember">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            Keep me signed in
          </label>
        </div>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}
        {help && !error && (
          <div className="login-note" role="status">
            Ask the ICT unit or your class teacher to reset it. You'll get a temporary password by SMS.
          </div>
        )}

        <button type="submit" className="login-submit">
          Sign in
        </button>

        <span className="login-help">
          Need help? Contact the ICT unit or your class teacher.
          <br />
          <span className="login-demo">
            Demo: students use an index number like <b>SAC/2016/0472</b>, staff use a staff ID like <b>T-0142</b>. Any password of 6+ characters.
          </span>
        </span>
      </form>
      <footer className="login-foot">
        <span>Terms of use</span>
        <span>Privacy &amp; cookies</span>
        <span>© 2026 St. Aloysius' College</span>
      </footer>
    </div>
  );
}
