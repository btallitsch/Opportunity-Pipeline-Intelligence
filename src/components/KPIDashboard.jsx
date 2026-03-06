/**
 * KPIDashboard Component
 * ──────────────────────
 * The KPIs tab. Displays aggregated metrics:
 *  - Stat tiles: total opps, avg score, top score, pipeline value, high priority, overdue
 *  - Type breakdown bar chart (pure CSS)
 *  - Score distribution histogram (pure CSS)
 *  - Top 3 opportunities quick-view
 */

import React, { useMemo } from 'react'
import { TrendingUp, Target, DollarSign, Star, AlertTriangle, BarChart2 } from 'lucide-react'
import { scoreTier } from '../utils/scoring'

function StatTile({ icon: Icon, label, value, sub, color = 'var(--gold)', accent }) {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 8,
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        borderLeft: accent ? `3px solid ${color}` : undefined,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon size={14} style={{ color }} />
        <span style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.08em', fontWeight: 600 }}>
          {label}
        </span>
      </div>
      <div
        style={{
          fontFamily: '"Bebas Neue", sans-serif',
          fontSize: 36,
          lineHeight: 1,
          letterSpacing: '0.04em',
          color: 'var(--text-primary)',
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>
      )}
    </div>
  )
}

function TypeBar({ type, count, total, color }) {
  const pct = total ? Math.round((count / total) * 100) : 0
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 80, fontSize: 12, color: 'var(--text-secondary)', flexShrink: 0 }}>
        {type}
      </div>
      <div
        style={{
          flex: 1,
          height: 8,
          background: 'var(--bg-elevated)',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: color,
            borderRadius: 4,
            transition: 'width 0.6s cubic-bezier(0.22,1,0.36,1)',
          }}
        />
      </div>
      <div
        style={{
          width: 28,
          textAlign: 'right',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 12,
          color: 'var(--text-muted)',
        }}
      >
        {count}
      </div>
    </div>
  )
}

const TYPE_COLORS = {
  Deal:        '#58a6ff',
  Partnership: '#3fb950',
  Project:     '#f0c040',
  Investment:  '#bc8cff',
}

function formatCurrency(v) {
  if (!v) return '$0'
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}K`
  return `$${v}`
}

export default function KPIDashboard({ kpis, opportunities }) {
  const top3 = opportunities.filter(o => o.status === 'active').slice(0, 3)

  // Score distribution: buckets 0-19, 20-39, 40-59, 60-79, 80-100
  const buckets = useMemo(() => {
    const bins = [0, 0, 0, 0, 0]
    const labels = ['0–19', '20–39', '40–59', '60–79', '80–100']
    opportunities.forEach(o => {
      const idx = Math.min(Math.floor(o.score / 20), 4)
      bins[idx]++
    })
    const max = Math.max(...bins, 1)
    return bins.map((count, i) => ({ label: labels[i], count, pct: Math.round((count / max) * 100) }))
  }, [opportunities])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Stat grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: 14,
        }}
      >
        <StatTile icon={Target}       label="TOTAL OPPS"     value={kpis.total}                  accent color="var(--blue)" />
        <StatTile icon={TrendingUp}   label="AVG SCORE"      value={kpis.avgScore}               accent color="var(--gold)" />
        <StatTile icon={Star}         label="TOP SCORE"      value={kpis.topScore}               accent color="var(--green)" />
        <StatTile icon={DollarSign}   label="PIPELINE VALUE" value={formatCurrency(kpis.totalRevenuePotential)} accent color="var(--green)" sub="estimated" />
        <StatTile icon={BarChart2}    label="HIGH PRIORITY"  value={kpis.highPriority}           accent color="var(--gold)"  sub="score ≥ 70" />
        <StatTile icon={AlertTriangle} label="OVERDUE"       value={kpis.overdueFollowUps}       accent color="var(--red)"  sub="follow-ups" />
      </div>

      {/* Two-column: Type breakdown + Score distribution */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Type breakdown */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: 20,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 16 }}>
            BY TYPE
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Object.entries(kpis.byType).map(([type, count]) => (
              <TypeBar
                key={type}
                type={type}
                count={count}
                total={kpis.total}
                color={TYPE_COLORS[type] || 'var(--gold)'}
              />
            ))}
            {Object.keys(kpis.byType).length === 0 && (
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>No data yet.</div>
            )}
          </div>
        </div>

        {/* Score distribution */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: 20,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 16 }}>
            SCORE DISTRIBUTION
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
            {buckets.map(b => (
              <div key={b.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div
                  style={{
                    width: '100%',
                    height: `${b.pct}%`,
                    minHeight: b.count > 0 ? 6 : 0,
                    background: b.label === '80–100' ? 'var(--green)'
                      : b.label === '60–79' ? 'var(--gold)'
                      : b.label === '40–59' ? 'var(--amber)'
                      : 'var(--red)',
                    borderRadius: '3px 3px 0 0',
                    transition: 'height 0.5s',
                  }}
                />
                <div style={{ fontSize: 9, color: 'var(--text-muted)', textAlign: 'center' }}>{b.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top 3 quick list */}
      {top3.length > 0 && (
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: 20,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 16 }}>
            TOP OPPORTUNITIES THIS PERIOD
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {top3.map((opp, i) => {
              const { css } = scoreTier(opp.score)
              return (
                <div
                  key={opp.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '10px 14px',
                    background: 'var(--bg-elevated)',
                    borderRadius: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Bebas Neue", sans-serif',
                      fontSize: 18,
                      color: i === 0 ? 'var(--gold)' : i === 1 ? '#c0c0c0' : '#cd7f32',
                      width: 20,
                      textAlign: 'center',
                    }}
                  >
                    {i + 1}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{opp.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{opp.type}{opp.company ? ` · ${opp.company}` : ''}</div>
                  </div>
                  <span
                    className={css}
                    style={{
                      fontFamily: '"Bebas Neue", sans-serif',
                      fontSize: 24,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {opp.score}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
