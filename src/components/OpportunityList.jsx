/**
 * OpportunityList Component
 * ──────────────────────────
 * The Pipeline tab. Shows ranked opportunities with:
 *  - Active / Closed filter tabs
 *  - Type filter chips
 *  - Sort toggle (Score / Date / Value)
 *  - Summary banner (top score highlighted)
 *  - OpportunityCard list
 */

import React, { useState, useMemo } from 'react'
import { Trophy, SlidersHorizontal } from 'lucide-react'
import OpportunityCard from './OpportunityCard'

const SORT_OPTIONS = [
  { id: 'score', label: 'Score' },
  { id: 'value', label: 'Value' },
  { id: 'date',  label: 'Newest' },
]

const TYPE_OPTIONS = ['All', 'Deal', 'Partnership', 'Project', 'Investment']

export default function OpportunityList({
  opportunities,
  onEdit,
  onClose,
  onDelete,
}) {
  const [statusFilter, setStatusFilter] = useState('active')
  const [typeFilter,   setTypeFilter]   = useState('All')
  const [sortBy,       setSortBy]       = useState('score')

  const filtered = useMemo(() => {
    let list = opportunities.filter(o => o.status === statusFilter)
    if (typeFilter !== 'All') {
      list = list.filter(o => o.type === typeFilter)
    }
    if (sortBy === 'value') {
      list = [...list].sort((a, b) => (b.estimatedValue || 0) - (a.estimatedValue || 0))
    } else if (sortBy === 'date') {
      list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
    // 'score' is already sorted by rankOpportunities in the hook
    return list
  }, [opportunities, statusFilter, typeFilter, sortBy])

  const topOpp = filtered[0]

  return (
    <div>
      {/* ── CONTROLS ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 20,
          flexWrap: 'wrap',
        }}
      >
        {/* Status tabs */}
        <div
          style={{
            display: 'flex',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: 3,
            gap: 2,
          }}
        >
          {['active', 'closed'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              style={{
                padding: '5px 14px',
                borderRadius: 6,
                border: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 500,
                fontFamily: '"DM Sans", sans-serif',
                background: statusFilter === s ? 'var(--bg-elevated)' : 'transparent',
                color: statusFilter === s ? 'var(--text-primary)' : 'var(--text-secondary)',
                textTransform: 'capitalize',
                transition: 'all 0.15s',
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Type chips */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {TYPE_OPTIONS.map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              style={{
                padding: '4px 12px',
                borderRadius: 99,
                border: `1px solid ${typeFilter === t ? 'var(--gold)' : 'var(--border)'}`,
                background: typeFilter === t ? 'rgba(240,192,64,0.12)' : 'transparent',
                color: typeFilter === t ? 'var(--gold)' : 'var(--text-secondary)',
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Sort */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SlidersHorizontal size={14} style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Sort:</span>
          {SORT_OPTIONS.map(o => (
            <button
              key={o.id}
              onClick={() => setSortBy(o.id)}
              style={{
                padding: '4px 10px',
                borderRadius: 6,
                border: 'none',
                cursor: 'pointer',
                fontSize: 12,
                fontFamily: '"DM Sans", sans-serif',
                background: sortBy === o.id ? 'var(--bg-elevated)' : 'transparent',
                color: sortBy === o.id ? 'var(--gold)' : 'var(--text-secondary)',
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── TOP OPPORTUNITY BANNER ── */}
      {topOpp && statusFilter === 'active' && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 18px',
            background: 'linear-gradient(135deg, rgba(240,192,64,0.08), rgba(240,192,64,0.03))',
            border: '1px solid rgba(240,192,64,0.25)',
            borderRadius: 8,
            marginBottom: 16,
          }}
        >
          <Trophy size={16} style={{ color: 'var(--gold)', flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Top opportunity this period:&nbsp;
          </span>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
            {topOpp.title}
          </span>
          <span
            style={{
              marginLeft: 'auto',
              fontFamily: '"Bebas Neue", sans-serif',
              fontSize: 22,
              color: 'var(--gold)',
              letterSpacing: '0.04em',
            }}
          >
            Score {topOpp.score}
          </span>
        </div>
      )}

      {/* ── LIST ── */}
      {filtered.length === 0 ? (
        <div
          style={{
            padding: '60px 20px',
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: 14,
          }}
        >
          {statusFilter === 'closed'
            ? 'No closed opportunities yet.'
            : 'No opportunities match this filter. Add one above!'}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((opp, idx) => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              rank={idx + 1}
              onEdit={onEdit}
              onClose={onClose}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}
