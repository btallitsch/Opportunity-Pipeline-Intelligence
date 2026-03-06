/**
 * Header Component
 * ────────────────
 * Top navigation bar with app branding, active tab indicator,
 * and a primary CTA to add a new opportunity.
 */

import React from 'react'
import { Target, Plus } from 'lucide-react'

const TABS = [
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'reminders', label: 'Follow-Ups' },
  { id: 'kpis', label: 'KPIs' },
]

export default function Header({ activeTab, onTabChange, onAddClick, overdueCount }) {
  return (
    <header
      style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-subtle)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 32,
          height: 60,
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: 'var(--gold)',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Target size={18} color="#080a0e" strokeWidth={2.5} />
          </div>
          <span
            style={{
              fontFamily: '"Bebas Neue", sans-serif',
              fontSize: 20,
              letterSpacing: '0.06em',
              color: 'var(--text-primary)',
            }}
          >
            Pipeline Intelligence
          </span>
        </div>

        {/* Nav tabs */}
        <nav style={{ display: 'flex', gap: 4, flex: 1 }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id
            const showBadge = tab.id === 'reminders' && overdueCount > 0
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 6,
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: 14,
                  fontWeight: 500,
                  background: isActive ? 'var(--bg-elevated)' : 'transparent',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  borderBottom: isActive ? '2px solid var(--gold)' : '2px solid transparent',
                  transition: 'all 0.15s',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {tab.label}
                {showBadge && (
                  <span
                    style={{
                      background: 'var(--red)',
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: 700,
                      borderRadius: 99,
                      padding: '1px 6px',
                      lineHeight: '16px',
                    }}
                  >
                    {overdueCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* CTA */}
        <button
          onClick={onAddClick}
          className="pulse-gold"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 16px',
            background: 'var(--gold)',
            color: '#080a0e',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 14,
            fontWeight: 600,
            flexShrink: 0,
            transition: 'transform 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <Plus size={16} strokeWidth={2.5} />
          New Opportunity
        </button>
      </div>
    </header>
  )
}
