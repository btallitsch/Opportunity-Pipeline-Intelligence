/**
 * OpportunityCard Component
 * ──────────────────────────
 * Displays a single opportunity with:
 *  - Rank badge (gold/silver/bronze for top 3)
 *  - Score display + animated bar
 *  - Key metadata (type, company, estimated value)
 *  - Follow-up date indicator (with overdue alert)
 *  - Action menu: Edit, Close, Delete
 */

import React, { useState } from 'react'
import {
  Building2, Calendar, DollarSign, MoreVertical,
  Edit3, CheckCircle, Trash2, AlertTriangle, ChevronDown, ChevronUp,
} from 'lucide-react'
import { scoreTier } from '../utils/scoring'
import ScoreBar from './ScoreBar'

const TYPE_COLORS = {
  Deal:        { bg: 'rgba(88,166,255,0.12)', color: '#58a6ff' },
  Partnership: { bg: 'rgba(63,185,80,0.12)',  color: '#3fb950' },
  Project:     { bg: 'rgba(240,192,64,0.12)', color: '#f0c040' },
  Investment:  { bg: 'rgba(188,140,255,0.12)',color: '#bc8cff' },
}

function rankBadgeClass(rank) {
  if (rank === 1) return 'rank-1'
  if (rank === 2) return 'rank-2'
  if (rank === 3) return 'rank-3'
  return 'rank-other'
}

function isOverdue(followUpDate) {
  if (!followUpDate) return false
  return new Date(followUpDate) < new Date()
}

function formatDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatCurrency(value) {
  if (!value) return null
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000)     return `$${(value / 1_000).toFixed(0)}K`
  return `$${value}`
}

export default function OpportunityCard({
  opportunity,
  rank,
  onEdit,
  onClose,
  onDelete,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const { css } = scoreTier(opportunity.score)
  const typeStyle = TYPE_COLORS[opportunity.type] || TYPE_COLORS.Deal
  const overdue   = isOverdue(opportunity.followUpDate)
  const isClosed  = opportunity.status === 'closed'

  return (
    <div
      className="glass-card animate-fade-up"
      style={{
        opacity: isClosed ? 0.6 : 1,
        '--delay': `${(rank - 1) * 0.06}s`,
        animationDelay: `${(rank - 1) * 0.06}s`,
      }}
    >
      {/* ── MAIN ROW ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '16px 20px',
        }}
      >
        {/* Rank */}
        <div
          className={rankBadgeClass(rank)}
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 13,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {rank}
        </div>

        {/* Title + meta */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span
              style={{
                fontWeight: 600,
                fontSize: 15,
                color: isClosed ? 'var(--text-muted)' : 'var(--text-primary)',
                textDecoration: isClosed ? 'line-through' : 'none',
              }}
            >
              {opportunity.title}
            </span>
            <span
              style={{
                ...typeStyle,
                fontSize: 11,
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 99,
                letterSpacing: '0.04em',
              }}
            >
              {opportunity.type}
            </span>
            {isClosed && (
              <span style={{ fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic' }}>
                Closed
              </span>
            )}
          </div>

          {/* Sub-meta row */}
          <div
            style={{
              display: 'flex',
              gap: 16,
              marginTop: 4,
              flexWrap: 'wrap',
              fontSize: 12,
              color: 'var(--text-secondary)',
            }}
          >
            {opportunity.company && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Building2 size={12} />
                {opportunity.company}
              </span>
            )}
            {opportunity.estimatedValue > 0 && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <DollarSign size={12} />
                {formatCurrency(opportunity.estimatedValue)}
              </span>
            )}
            {opportunity.followUpDate && (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  color: overdue ? 'var(--red)' : 'var(--text-secondary)',
                  fontWeight: overdue ? 600 : 400,
                }}
              >
                {overdue ? <AlertTriangle size={12} /> : <Calendar size={12} />}
                {overdue ? 'Overdue · ' : 'Follow-up · '}
                {formatDate(opportunity.followUpDate)}
              </span>
            )}
          </div>
        </div>

        {/* Score */}
        <div
          style={{
            textAlign: 'right',
            minWidth: 80,
            flexShrink: 0,
          }}
        >
          <div
            className={css}
            style={{
              fontFamily: '"Bebas Neue", sans-serif',
              fontSize: 28,
              lineHeight: 1,
              letterSpacing: '0.04em',
            }}
          >
            {opportunity.score}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>SCORE</div>
          <div style={{ width: 80, marginTop: 6 }}>
            <ScoreBar score={opportunity.score} height={3} />
          </div>
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(v => !v)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            padding: 4,
            flexShrink: 0,
          }}
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {/* Menu */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <button
            onClick={() => setMenuOpen(v => !v)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              padding: 4,
            }}
          >
            <MoreVertical size={16} />
          </button>
          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: '100%',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                minWidth: 140,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                zIndex: 100,
                overflow: 'hidden',
              }}
            >
              {[
                { icon: Edit3, label: 'Edit', action: () => { onEdit(opportunity); setMenuOpen(false) }, color: 'var(--text-primary)' },
                !isClosed && { icon: CheckCircle, label: 'Mark Closed', action: () => { onClose(opportunity.id); setMenuOpen(false) }, color: 'var(--green)' },
                { icon: Trash2, label: 'Delete', action: () => { onDelete(opportunity.id); setMenuOpen(false) }, color: 'var(--red)' },
              ].filter(Boolean).map(item => (
                <button
                  key={item.label}
                  onClick={item.action}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '10px 14px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: item.color,
                    fontSize: 13,
                    fontFamily: '"DM Sans", sans-serif',
                    textAlign: 'left',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--border-subtle)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                >
                  <item.icon size={14} />
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── EXPANDED DETAIL ── */}
      {expanded && (
        <div
          style={{
            padding: '0 20px 20px',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: 16,
          }}
        >
          {/* Score breakdown */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 12,
              marginBottom: 16,
            }}
          >
            {[
              { label: 'Revenue',     value: opportunity.revenue,     weight: '35%' },
              { label: 'Probability', value: opportunity.probability,  weight: '30%' },
              { label: 'Strategic',   value: opportunity.strategic,    weight: '20%' },
              { label: 'Effort',      value: opportunity.effort,       weight: '15%', invert: true },
            ].map(dim => (
              <div
                key={dim.label}
                style={{
                  background: 'var(--bg-elevated)',
                  borderRadius: 6,
                  padding: '10px 12px',
                }}
              >
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>
                  {dim.label.toUpperCase()} · {dim.weight}
                </div>
                <div
                  style={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 20,
                    fontWeight: 700,
                    color: dim.invert
                      ? dim.value <= 4 ? 'var(--green)' : dim.value <= 7 ? 'var(--amber)' : 'var(--red)'
                      : dim.value >= 8 ? 'var(--green)' : dim.value >= 5 ? 'var(--amber)' : 'var(--red)',
                  }}
                >
                  {dim.value}
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 400 }}>/10</span>
                </div>
                {dim.invert && (
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                    Lower = better
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Notes */}
          {opportunity.notes && (
            <div
              style={{
                fontSize: 13,
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                borderLeft: '2px solid var(--border)',
                paddingLeft: 12,
              }}
            >
              {opportunity.notes}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
