/**
 * FollowUpReminders Component
 * ────────────────────────────
 * The Follow-Ups tab. Shows:
 *  - OVERDUE section (red alert, action required)
 *  - DUE THIS WEEK section (amber)
 *  - UPCOMING section (everything else with a follow-up date)
 *
 * Each reminder card lets the user:
 *  - Snooze 3 days / 7 days / 2 weeks
 *  - Mark opportunity as Closed
 */

import React from 'react'
import { AlertTriangle, Clock, CalendarCheck, RefreshCw, CheckCircle } from 'lucide-react'
import ScoreBar from './ScoreBar'

function daysUntil(dateStr) {
  if (!dateStr) return null
  const diff = new Date(dateStr) - new Date()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })
}

function ReminderCard({ opp, onSnooze, onClose }) {
  const days = daysUntil(opp.followUpDate)
  const isOverdue = days !== null && days < 0

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${isOverdue ? 'rgba(248,81,73,0.3)' : 'var(--border-subtle)'}`,
        borderRadius: 8,
        padding: '16px 20px',
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>
            {opp.title}
          </span>
          <span
            style={{
              fontSize: 10,
              fontFamily: '"JetBrains Mono", monospace',
              background: 'var(--bg-elevated)',
              color: 'var(--text-muted)',
              padding: '2px 7px',
              borderRadius: 4,
            }}
          >
            {opp.type}
          </span>
        </div>

        {opp.company && (
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
            {opp.company}
          </div>
        )}

        <div style={{ width: 160, marginBottom: 8 }}>
          <ScoreBar score={opp.score} height={3} showLabel />
        </div>

        <div
          style={{
            fontSize: 12,
            color: isOverdue ? 'var(--red)' : days <= 7 ? 'var(--amber)' : 'var(--text-secondary)',
            fontWeight: isOverdue ? 600 : 400,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {isOverdue
            ? <><AlertTriangle size={12} /> Overdue by {Math.abs(days)} day{Math.abs(days) !== 1 ? 's' : ''} · {formatDate(opp.followUpDate)}</>
            : <><Clock size={12} /> Due {formatDate(opp.followUpDate)}</>
          }
        </div>

        {opp.notes && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, fontStyle: 'italic' }}>
            "{opp.notes.slice(0, 100)}{opp.notes.length > 100 ? '…' : ''}"
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'right', marginBottom: 2 }}>
          SNOOZE
        </div>
        {[
          { label: '+3d', days: 3 },
          { label: '+7d', days: 7 },
          { label: '+14d', days: 14 },
        ].map(s => (
          <button
            key={s.label}
            onClick={() => onSnooze(opp.id, s.days)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '5px 10px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 5,
              color: 'var(--text-secondary)',
              fontSize: 12,
              cursor: 'pointer',
              fontFamily: '"JetBrains Mono", monospace',
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            <RefreshCw size={10} />
            {s.label}
          </button>
        ))}
        <button
          onClick={() => onClose(opp.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '5px 10px',
            background: 'rgba(63,185,80,0.1)',
            border: '1px solid rgba(63,185,80,0.3)',
            borderRadius: 5,
            color: 'var(--green)',
            fontSize: 12,
            cursor: 'pointer',
            fontFamily: '"DM Sans", sans-serif',
            marginTop: 4,
          }}
        >
          <CheckCircle size={10} />
          Done
        </button>
      </div>
    </div>
  )
}

function Section({ title, icon: Icon, color, items, onSnooze, onClose }) {
  if (!items.length) return null
  return (
    <div style={{ marginBottom: 32 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 12,
        }}
      >
        <Icon size={14} style={{ color }} />
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.1em',
            color,
          }}
        >
          {title}
        </span>
        <span
          style={{
            background: 'var(--bg-elevated)',
            color: 'var(--text-muted)',
            fontSize: 10,
            padding: '2px 7px',
            borderRadius: 99,
            fontFamily: '"JetBrains Mono", monospace',
          }}
        >
          {items.length}
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(opp => (
          <ReminderCard key={opp.id} opp={opp} onSnooze={onSnooze} onClose={onClose} />
        ))}
      </div>
    </div>
  )
}

export default function FollowUpReminders({ opportunities, onSnooze, onClose }) {
  const active = opportunities.filter(o => o.status === 'active' && o.followUpDate)

  const overdue    = active.filter(o => daysUntil(o.followUpDate) < 0)
  const thisWeek   = active.filter(o => { const d = daysUntil(o.followUpDate); return d >= 0 && d <= 7 })
  const upcoming   = active.filter(o => daysUntil(o.followUpDate) > 7)

  if (!active.length) {
    return (
      <div
        style={{
          padding: '80px 20px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: 14,
        }}
      >
        <CalendarCheck size={40} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
        <div>No follow-ups scheduled.</div>
        <div style={{ fontSize: 12, marginTop: 6 }}>
          Add a follow-up date when creating or editing an opportunity.
        </div>
      </div>
    )
  }

  return (
    <div>
      <Section
        title="OVERDUE — ACTION REQUIRED"
        icon={AlertTriangle}
        color="var(--red)"
        items={overdue}
        onSnooze={onSnooze}
        onClose={onClose}
      />
      <Section
        title="DUE THIS WEEK"
        icon={Clock}
        color="var(--amber)"
        items={thisWeek}
        onSnooze={onSnooze}
        onClose={onClose}
      />
      <Section
        title="UPCOMING"
        icon={CalendarCheck}
        color="var(--text-secondary)"
        items={upcoming}
        onSnooze={onSnooze}
        onClose={onClose}
      />
    </div>
  )
}
