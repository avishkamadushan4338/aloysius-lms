import { useState } from 'react';
import { Icon } from '../../components/Icon';
import { Modal, Toggle } from '../../components/ui';
import { initialsOf } from '../../data/grades';
import { auditLog, defaultPermissions, permissionGroups, roles, services, userTabs, users, type UserTab } from '../../data/staff';
import { useToast } from '../../lib/toast';
import { StaffPage } from './StaffPage';

const TONE = { ok: 'var(--ok)', warn: 'var(--amber)' } as const;

/* ---------- Users & accounts ---------- */

const COLS = 'minmax(0,1.4fr) 120px minmax(0,1fr) 120px 90px 170px';

export function Users() {
  const flash = useToast();
  const [tab, setTab] = useState<UserTab>('Students');
  const [q, setQ] = useState('');
  const [disabled, setDisabled] = useState<Record<string, boolean>>({});
  const [importing, setImporting] = useState(false);
  const query = q.trim().toLowerCase();
  const list = users[tab].filter(([name, id]) => !query || name.toLowerCase().includes(query) || id.toLowerCase().includes(query));

  return (
    <StaffPage eyebrow="ICT unit" title="Users & accounts" cta={{ label: 'Add user', icon: 'plus', onClick: () => flash('New user form opened') }}>
      <div className="row gap-12 wrap">
        <div className="segmented">
          {userTabs.map((t) => (
            <button key={t.id} className={tab === t.id ? 'active' : ''} style={tab === t.id ? { background: 'var(--brand)', color: 'var(--onBrand)' } : undefined} onClick={() => setTab(t.id)}>
              {t.id} · {t.count}
            </button>
          ))}
        </div>
        <label className="search" style={{ maxWidth: 320 }}>
          <Icon name="search" size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or index no." aria-label="Search users" />
        </label>
        <span className="grow" />
        <button className="btn btn-ghost" style={{ background: 'var(--surface)' }} onClick={() => setImporting(true)}>
          <Icon name="upload" size={16} />
          Bulk import CSV
        </button>
      </div>

      <section className="card flush" style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: 820 }}>
          <div className="table-head" style={{ gridTemplateColumns: COLS }}>
            <span>Name</span>
            <span>ID</span>
            <span>Class / role</span>
            <span>Last sign-in</span>
            <span>Status</span>
            <span />
          </div>
          {list.map(([name, id, cls, last]) => {
            const off = disabled[id];
            return (
              <div key={id} className="table-row" style={{ gridTemplateColumns: COLS, padding: '10px 22px' }}>
                <div className="row gap-10" style={{ minWidth: 0 }}>
                  <div className="avatar sm">{initialsOf(name)}</div>
                  <span className="strong ellipsis">{name}</span>
                </div>
                <span className="muted" style={{ fontSize: 13 }}>
                  {id}
                </span>
                <span className="ellipsis" style={{ fontSize: 13 }}>
                  {cls}
                </span>
                <span className="muted" style={{ fontSize: 13 }}>
                  {last}
                </span>
                <span>
                  <span className={`pill xs ${off ? 'bad' : 'ok'}`}>{off ? 'Disabled' : 'Active'}</span>
                </span>
                <div className="row gap-6" style={{ justifyContent: 'flex-end' }}>
                  <button className="btn xs btn-ghost" onClick={() => flash(`Temporary password sent to ${name}`)}>
                    <Icon name="key" size={13} />
                    Reset
                  </button>
                  <button className="btn xs btn-ghost" style={{ color: off ? 'var(--ok)' : 'var(--bad)' }} onClick={() => setDisabled({ ...disabled, [id]: !off })}>
                    {off ? 'Enable' : 'Disable'}
                  </button>
                </div>
              </div>
            );
          })}
          {!list.length && <div className="empty" style={{ margin: 22 }}>No users match “{q}”.</div>}
        </div>
      </section>

      {importing && (
        <Modal onClose={() => setImporting(false)}>
          <div className="row between" style={{ alignItems: 'flex-start' }}>
            <div className="stack gap-4">
              <span className="eyebrow">ICT unit</span>
              <span className="serif" style={{ fontSize: 32, lineHeight: 1 }}>
                Bulk import users
              </span>
            </div>
            <button className="icon-btn sm" onClick={() => setImporting(false)} aria-label="Close">
              <Icon name="x" size={16} />
            </button>
          </div>
          <ol className="stack gap-10" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {[
              <>
                Download the template: <b>name, index_no, grade, class, parent_mobile</b>
              </>,
              'Upload the completed CSV',
              'Review, then create accounts and send first-time passwords',
            ].map((t, i) => (
              <li key={i} className="row gap-12" style={{ fontSize: 14 }}>
                <span className="avatar sm amber" style={{ width: 26, height: 26 }}>
                  {i + 1}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <label className="dropzone" style={{ cursor: 'pointer' }}>
            <Icon name="upload" size={24} style={{ color: 'var(--accentText)' }} />
            <span className="strong" style={{ color: 'var(--text)' }}>
              Drop CSV here
            </span>
            <span className="small">Up to 2,000 rows</span>
            <input type="file" accept=".csv,text/csv" className="sr-only" />
          </label>
          <div className="row gap-10" style={{ justifyContent: 'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => setImporting(false)}>
              Cancel
            </button>
            <button
              className="btn btn-brand"
              onClick={() => {
                setImporting(false);
                flash('Import queued · accounts will be created in a few minutes');
              }}
            >
              Import
            </button>
          </div>
        </Modal>
      )}
    </StaffPage>
  );
}

/* ---------- Roles & permissions ---------- */

export function Roles() {
  const [sel, setSel] = useState(1);
  const [perm, setPerm] = useState<Record<string, boolean>>({});
  let k = 0;

  return (
    <StaffPage eyebrow="ICT unit" title="Roles & permissions">
      <div className="grid cols-1-12" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>
        <section className="card stack gap-4" style={{ padding: 10 }}>
          {roles.map(([name, count], i) => (
            <button key={name} className={`list-btn warm${sel === i ? ' active' : ''}`} style={{ padding: '14px 14px' }} onClick={() => setSel(i)}>
              <div className="grow stack">
                <span className="strong">{name}</span>
                <span className="muted small">{count} users</span>
              </div>
              <Icon name="chev" size={16} style={{ color: 'var(--muted)' }} />
            </button>
          ))}
        </section>
        <section className="card flush">
          <div className="stack" style={{ padding: '20px 22px', borderBottom: '1px solid var(--line)' }}>
            <span className="serif" style={{ fontSize: 28, lineHeight: 1.1 }}>
              {roles[sel][0]}
            </span>
            <span className="muted" style={{ fontSize: 13 }}>
              Changes apply at the user's next sign-in
            </span>
          </div>
          {permissionGroups.map(([group, items]) => (
            <div key={group} className="stack" style={{ padding: '16px 22px', borderBottom: '1px solid var(--line)' }}>
              <span className="eyebrow" style={{ fontSize: 11, letterSpacing: '.16em', marginBottom: 4 }}>
                {group}
              </span>
              {items.map((label) => {
                const idx = k++;
                const key = `${sel}:${idx}`;
                const on = key in perm ? perm[key] : defaultPermissions[sel].includes(idx);
                return <Toggle key={label} label={label} on={on} onFlip={() => setPerm({ ...perm, [key]: !on })} />;
              })}
            </div>
          ))}
        </section>
      </div>
    </StaffPage>
  );
}

/* ---------- System & storage ---------- */

export function System() {
  return (
    <StaffPage eyebrow="ICT unit" title="System & storage">
      <div className="grid cols-kpi">
        <div className="kpi hero-kpi" style={{ background: 'var(--forest)' }}>
          <span className="label" style={{ fontSize: 11 }}>
            Storage
          </span>
          <span className="value" style={{ fontSize: 44 }}>
            2.3 TB <small>of 4 TB</small>
          </span>
          <div className="row" style={{ height: 8, borderRadius: 4, overflow: 'hidden', background: 'rgba(246,240,225,.14)', margin: '6px 0' }}>
            <span style={{ width: '45%', height: '100%', background: 'var(--amber)' }} />
            <span style={{ width: '10%', height: '100%', background: '#F6F0E1' }} />
            <span style={{ width: '2.5%', height: '100%', background: 'var(--mist)' }} />
          </div>
          <span className="muted small">Recordings 1.8 TB · Files 0.4 TB · Other 0.1 TB</span>
        </div>
        <div className="kpi">
          <span className="label" style={{ fontSize: 11 }}>
            Active users today
          </span>
          <span className="value" style={{ fontSize: 44 }}>
            1,684
          </span>
          <span className="muted small">Peak 7:45 am · 912 at once</span>
        </div>
        <div className="kpi">
          <span className="label" style={{ fontSize: 11 }}>
            Last backup
          </span>
          <span className="value" style={{ fontSize: 44 }}>
            02:00
          </span>
          <span className="muted small">Nightly · completed in 41 min</span>
        </div>
      </div>
      <div className="grid cols-1-14">
        <section className="card stack gap-4" style={{ padding: 22 }}>
          <span className="card-title" style={{ marginBottom: 8 }}>
            Services
          </span>
          {services.map((s) => (
            <div key={s.n} className="row gap-12 divider-top" style={{ padding: '12px 0' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: TONE[s.tone], flex: 'none' }} />
              <span className="grow strong">{s.n}</span>
              <span className="muted" style={{ fontSize: 13, color: s.tone === 'warn' ? 'var(--accentText)' : undefined }}>
                {s.s}
              </span>
            </div>
          ))}
        </section>
        <section className="card stack gap-4" style={{ padding: 22 }}>
          <span className="card-title" style={{ marginBottom: 8 }}>
            Audit log
          </span>
          {auditLog.map((a) => (
            <div key={a.t + a.who} className="row gap-14 divider-top" style={{ padding: '12px 0', alignItems: 'flex-start' }}>
              <span className="muted" style={{ width: 44, flex: 'none', font: '700 12px var(--font-ui)', paddingTop: 2 }}>
                {a.t}
              </span>
              <span>
                <b>{a.who}</b> <span className="muted">{a.what}</span>
              </span>
            </div>
          ))}
        </section>
      </div>
    </StaffPage>
  );
}
