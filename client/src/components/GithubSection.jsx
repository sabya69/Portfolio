import React, { useEffect, useState } from 'react';
import { ExternalLink, Star, GitFork } from 'lucide-react';
import { Note, Icon } from './Doodle.jsx';
import './GithubSection.css';

const dayOf = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function GithubSection({ profile }) {
  const username = profile?.github ? profile.github.replace(/\/+$/, '').split('/').pop() : 'sabya69';
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [state, setState] = useState('loading'); // loading | ok | failed
  const [lang, setLang] = useState(null);

  // Everything shown here comes live from GitHub's public API.
  useEffect(() => {
    let alive = true;
    const get = (url) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    Promise.all([
      get(`https://api.github.com/users/${username}`),
      get(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`),
    ])
      .then(([u, list]) => {
        if (!alive) return;
        setUser(u);
        setRepos(list.filter((r) => !r.fork));
        setState('ok');
      })
      .catch(() => alive && setState('failed'));
    return () => { alive = false; };
  }, [username]);

  const counts = repos.reduce((m, r) => (r.language ? { ...m, [r.language]: (m[r.language] || 0) + 1 } : m), {});
  const languages = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);
  const shown = repos.filter((r) => !lang || r.language === lang).slice(0, 4);
  const value = (v) => (state === 'ok' ? v : '–');
  const emptyText = state === 'loading' ? 'Loading from GitHub…' : "GitHub didn't respond. Open the profile to see the repositories.";

  return (
    <section id="github" style={{ background: '#ffffff', borderTop: '1px solid #e2eaf4' }}>
      <div className="container dd-container">
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 40px auto' }}>
          <span className="category-badge">OPEN SOURCE</span>
          <h2 className="section-title">
            GitHub <span style={{ color: 'var(--primary)' }}>Activity</span>
          </h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Latest repositories, languages and commits, fetched live from GitHub.
          </p>
        </div>

        <div className="dd-gutter">
          <div className="dd-notes">
            {/* notes stay on the right: the mascot walks down the left side */}
            <Icon name="code" className="dd-icon-l" style={{ top: -30 }} />
            <Note side="right" top={20}>Live from GitHub ⚡</Note>
            <Note side="right" top={210}>Chai-fueled commits ☕</Note>
            <Icon name="spark" className="dd-icon-r" style={{ top: 380 }} />
            <Note side="right" top={480}>Every green square is real work 🌱</Note>
            <Icon name="gear" className="dd-icon-r" style={{ top: 640 }} />
          </div>

          <div className="gh-grid">
            <div>
              <h3 className="gh-title">Recently pushed{lang ? ` in ${lang}` : ''}</h3>
              <div className="gh-stack">
                {shown.length === 0 && <p className="gh-panel gh-muted">{emptyText}</p>}
                {shown.map((r) => (
                  <a key={r.id} className="gh-panel gh-repo" href={r.html_url} target="_blank" rel="noopener noreferrer">
                    <strong>{r.name}</strong>
                    {r.description && <span className="gh-desc">{r.description}</span>}
                    <span className="gh-meta">
                      {r.language && <span>{r.language}</span>}
                      <span><Star size={13} /> {r.stargazers_count}</span>
                      <span><GitFork size={13} /> {r.forks_count}</span>
                      <span>{dayOf(r.pushed_at)}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="gh-title">Languages</h3>
              <div className="gh-panel">
                {languages.length === 0 && <p className="gh-muted">{emptyText}</p>}
                {languages.map(([name, n]) => (
                  <button key={name} type="button" className={`gh-lang${lang === name ? ' on' : ''}`} aria-pressed={lang === name} onClick={() => setLang(lang === name ? null : name)}>
                    <span>{name}</span><span>{n} {n === 1 ? 'repo' : 'repos'}</span>
                    <i style={{ width: `${(n / languages[0][1]) * 100}%` }} />
                  </button>
                ))}
                {languages.length > 0 && <p className="gh-muted">Select a language to filter the repositories.</p>}
              </div>
            </div>

            <div>
              <h3 className="gh-title">At a glance</h3>
              <div className="gh-stats">
                <div className="gh-panel"><b>{value(user?.public_repos)}</b><span>Public repos</span></div>
                <div className="gh-panel"><b>{value(stars)}</b><span>Stars earned</span></div>
                <div className="gh-panel"><b>{value(user?.followers)}</b><span>Followers</span></div>
                <div className="gh-panel"><b>{value(user?.following)}</b><span>Following</span></div>
              </div>
              <a className="btn-primary gh-profile" href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">
                View GitHub profile <ExternalLink size={15} />
              </a>
            </div>
          </div>

          <div className="gh-panel gh-graph">
            <h3 className="gh-title">Contributions in the last year</h3>
            <div style={{ overflowX: 'auto' }}>
              <img src={`https://ghchart.rshah.org/5271ff/${username}`} alt={`${username}'s GitHub contribution chart`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
