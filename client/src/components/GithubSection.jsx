import React from 'react';
import { GitCommit, Flame, Award, ExternalLink, Code2, Sparkles } from 'lucide-react';

export default function GithubSection({ profile }) {
  const username = profile?.github ? profile.github.split('/').pop() : 'sabya69';

  return (
    <section id="github" style={{ background: '#ffffff', borderTop: '1px solid #e2eaf4' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 40px auto' }}>
          <span className="category-badge">LIVE METRICS & STREAK</span>
          <h2 className="section-title">
            GitHub <span style={{ color: 'var(--primary)' }}>Activity & Coding Streak</span>
          </h2>
          <p className="section-subtitle">
            Real-time live monitoring of open-source contributions, daily commit history, and technical activity on GitHub.
          </p>
        </div>

        {/* Top Highlight Metric Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '36px'
        }}>
          
          <div className="card" style={{ padding: '24px', background: '#f8fbff', textAlign: 'center' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
              <GitCommit size={24} color="var(--primary)" />
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-heading)' }}>
              605+
            </h3>
            <p style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-body)' }}>
              Annual Contributions
            </p>
          </div>

          <div className="card" style={{ padding: '24px', background: '#fffbeb', border: '1px solid #fde68a', textAlign: 'center' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
              <Flame size={24} color="#d97706" />
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#b45309' }}>
              Active
            </h3>
            <p style={{ fontSize: '0.88rem', fontWeight: '700', color: '#92400e' }}>
              Daily Coding Streak
            </p>
          </div>

          <div className="card" style={{ padding: '24px', background: '#ecfdf5', border: '1px solid #a7f3d0', textAlign: 'center' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
              <Code2 size={24} color="#059669" />
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#047857' }}>
              Python & C++
            </h3>
            <p style={{ fontSize: '0.88rem', fontWeight: '700', color: '#065f46' }}>
              Top Engineering Stack
            </p>
          </div>

          <div className="card" style={{ padding: '24px', background: '#f5f3ff', border: '1px solid #ddd6fe', textAlign: 'center' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ede9fe', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
              <Award size={24} color="#7c3aed" />
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#6d28d9' }}>
              6+ Repos
            </h3>
            <p style={{ fontSize: '0.88rem', fontWeight: '700', color: '#5b21b6' }}>
              Published AI & Web Repos
            </p>
          </div>

        </div>

        {/* Live Contribution Heatmap Card */}
        <div className="card" style={{ padding: '32px', background: '#ffffff', marginBottom: '32px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
            <div style={{ textAlign: 'left' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-heading)' }}>
                Live Contribution Graph (@{username})
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-body)' }}>
                Real-time commit heat-map fetched live from GitHub servers.
              </p>
            </div>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Sparkles size={15} color="var(--primary)" /> View GitHub Profile <ExternalLink size={14} />
            </a>
          </div>

          <div style={{ overflowX: 'auto', padding: '16px 0' }}>
            <img
              src={`https://ghchart.rshah.org/5271ff/${username}`}
              alt={`${username}'s Live GitHub Contribution Chart`}
              style={{ width: '100%', maxWidth: '850px', height: 'auto', minWidth: '600px' }}
            />
          </div>
        </div>

        {/* Live GitHub Stats & Language Badges */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          
          <div className="card" style={{ padding: '24px', background: '#fafafd', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=default&hide_border=true&title_color=5271ff&icon_color=5271ff&text_color=5e6e82&bg_color=00000000`}
              alt="GitHub Stats"
              style={{ width: '100%', maxWidth: '420px', height: 'auto' }}
            />
          </div>

          <div className="card" style={{ padding: '24px', background: '#fafafd', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=default&hide_border=true&title_color=5271ff&text_color=5e6e82&bg_color=00000000`}
              alt="Top Languages"
              style={{ width: '100%', maxWidth: '420px', height: 'auto' }}
            />
          </div>

        </div>

      </div>
    </section>
  );
}
