import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Crest, Wordmark } from './Brand';
import { Icon, type IconName } from './Icon';
import { useTheme } from '../lib/theme';

export interface NavEntry {
  to: string;
  label: string;
  icon: IconName;
  badge?: string | number;
  /** Extra path prefixes that should also highlight this entry. */
  match?: string[];
  /** Only highlight on an exact path match. */
  end?: boolean;
}

interface AppShellProps {
  nav: NavEntry[];
  user: { name: string; initials: string; role: string };
  onSignOut: () => void;
  searchPlaceholder: string;
  tagline?: string;
  /** Rendered between the brand and the nav (e.g. the staff role switcher). */
  sidebarTop?: ReactNode;
  /** Rendered above the signed-in user (e.g. the term card). */
  sidebarFoot?: ReactNode;
  children: ReactNode;
}

export function AppShell({ nav, user, onSignOut, searchPlaceholder, tagline, sidebarTop, sidebarFoot, children }: AppShellProps) {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className={`shell${open ? ' nav-open' : ''}`}>
      <div className="scrim" onClick={() => setOpen(false)} />
      <aside className={`sidebar${sidebarTop ? ' wide' : ''}`}>
        <div className="sidebar-brand">
          <Crest size={tagline ? 36 : 34} />
          <div className="stack gap-4">
            <Wordmark size={tagline ? 26 : 28} />
            {tagline && <span style={{ font: '700 9px var(--font-ui)', letterSpacing: '.24em', color: 'var(--amber)' }}>{tagline}</span>}
          </div>
        </div>
        {sidebarTop}
        <nav className="sidebar-nav" aria-label="Main">
          {nav.map((n) => {
            const extra = n.match?.some((m) => pathname.startsWith(m));
            return (
              <NavLink key={n.to + n.label} to={n.to} end={n.end} className={({ isActive }) => `nav-item${isActive || extra ? ' active' : ''}`}>
                <Icon name={n.icon} size={19} />
                <span className="grow">{n.label}</span>
                {n.badge ? <span className="badge">{n.badge}</span> : null}
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-foot">
          {sidebarFoot}
          <div className="me">
            <div className="avatar amber" style={{ width: 38, height: 38 }}>
              {user.initials}
            </div>
            <div className="grow stack">
              <span className="name ellipsis">{user.name}</span>
              <span className="role">{user.role}</span>
            </div>
            <button onClick={onSignOut} title="Sign out" aria-label="Sign out">
              <Icon name="logout" size={18} />
            </button>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon name="menu" size={18} />
          </button>
          <label className="search">
            <Icon name="search" size={17} />
            <span className="sr-only">Search</span>
            <input placeholder={searchPlaceholder} />
            <span className="kbd">⌘K</span>
          </label>
          <div className="spacer" />
          <button className="icon-btn" onClick={toggle} title={theme === 'dark' ? 'Light mode' : 'Dark mode'} aria-label="Toggle dark mode">
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
          <button className="icon-btn" aria-label="Notifications">
            <Icon name="bell" size={18} />
            <span className="notif-dot" />
          </button>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
