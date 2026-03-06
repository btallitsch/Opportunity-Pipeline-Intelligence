/**
 * OpportunityForm Component
 * ──────────────────────────
 * Modal overlay for creating or editing an opportunity.
 *
 * Inputs:
 *  - Title, Type (select), Company, Estimated Value
 *  - Scoring sliders: Revenue, Probability, Strategic, Effort
 *  - Follow-up date, Notes
 *
 * Live score preview updates as sliders move.
 */

import React, { useState, useEffect } from 'react'
import { X, Zap } from 'lucide-react'
import { calculateScore, scoreTier } from '../utils/scoring'
import ScoreBar from './ScoreBar'

const DEFAULTS = {
  title:          '',
  type:           'Deal',
  company:        '',
  estimatedValue: '',
  revenue:        5,
  probability:    5,
  strategic:      5,
  effort:         5,
  followUpDate:   '',
  notes:          '',
}

const TYPES = ['Deal', 'Partnership', 'Project', 'Investment']

function Slider({ label, hint, name, value, onChange, invert = false }) {
  const color = invert
    ? value <= 3 ? 'var(--green)' : value <= 6 ? 'var(--amber)' : 'var(--red)'
    : value >= 8 ? 'var(--green)' : value >= 5 ? 'var(--amber)' : 'var(--red)'

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <div>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
            {label}
          </span>
          {hint && (
            <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 6 }}>
              {hint}
            </span>
          )}
        </div>
        <span
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 16,
            fontWeight: 700,
            color,
          }}
        >
          {value}
        </span>
      </div>
      <input
        type="range"
        min={1}
        max={10}
        value={value}
        name={name}
        onChange={onChange}
        style={{ width: '100%', accentColor: color, cursor: 'pointer' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
        <span>{invert ? 'Low effort' : 'Low'}</span>
        <span>{invert ? 'High effort' : 'High'}</span>
      </div>
    </div>
  )
}

export default function OpportunityForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState({ ...DEFAULTS, ...initial })

  useEffect(() => {
    if (initial) setForm({ ...DEFAULTS, ...initial })
  }, [initial])

  const liveScore = calculateScore({
    revenue:     form.revenue,
    probability: form.probability,
    strategic:   form.strategic,
    effort:      form.effort,
  })

  const { label: tierLabel, css: tierCss } = scoreTier(liveScore)

  function handleChange(e) {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'range' || type === 'number' ? Number(value) : value,
    }))
  }

  function handleSubmit() {
    if (!form.title.trim()) return
    onSave({
      ...form,
      estimatedValue: form.estimatedValue ? Number(form.estimatedValue) : 0,
    })
    onClose()
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(8,10,14,0.85)',
        backdropFilter: 'blur(4px)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 640,
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: 28,
          position: 'relative',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h2
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 26,
                letterSpacing: '0.05em',
                color: 'var(--text-primary)',
              }}
            >
              {initial?.id ? 'Edit Opportunity' : 'New Opportunity'}
            </h2>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
              Fill in the details to generate your score
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Live Score Preview */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: '14px 18px',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <Zap size={16} style={{ color: 'var(--gold)', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>LIVE SCORE PREVIEW</div>
            <ScoreBar score={liveScore} height={6} />
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div
              className={tierCss}
              style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 36, lineHeight: 1, letterSpacing: '0.04em' }}
            >
              {liveScore}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tierLabel}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Basic info */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Opportunity Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Commercial Fleet Deal"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Type</label>
              <select name="type" value={form.type} onChange={handleChange} style={inputStyle}>
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Company / Contact</label>
              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g. Acme Corp"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Estimated Value ($)</label>
              <input
                name="estimatedValue"
                type="number"
                value={form.estimatedValue}
                onChange={handleChange}
                placeholder="e.g. 50000"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Follow-up Date</label>
              <input
                name="followUpDate"
                type="date"
                value={form.followUpDate}
                onChange={handleChange}
                style={{ ...inputStyle, colorScheme: 'dark' }}
              />
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 16 }}>
              SCORING FACTORS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <Slider label="Revenue Potential" hint="35%" name="revenue" value={form.revenue} onChange={handleChange} />
              <Slider label="Probability to Close" hint="30%" name="probability" value={form.probability} onChange={handleChange} />
              <Slider label="Strategic Value" hint="20%" name="strategic" value={form.strategic} onChange={handleChange} />
              <Slider label="Effort Required" hint="15% · inverted" name="effort" value={form.effort} onChange={handleChange} invert />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label style={labelStyle}>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Key context, next steps, blockers..."
              rows={3}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.5 }}
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button
              onClick={onClose}
              style={{
                padding: '9px 20px',
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: 6,
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 14,
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!form.title.trim()}
              style={{
                padding: '9px 24px',
                background: form.title.trim() ? 'var(--gold)' : 'var(--bg-elevated)',
                border: 'none',
                borderRadius: 6,
                color: form.title.trim() ? '#080a0e' : 'var(--text-muted)',
                cursor: form.title.trim() ? 'pointer' : 'not-allowed',
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {initial?.id ? 'Save Changes' : 'Add Opportunity'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: 12,
  fontWeight: 500,
  color: 'var(--text-secondary)',
  marginBottom: 6,
  letterSpacing: '0.02em',
}

const inputStyle = {
  width: '100%',
  padding: '9px 12px',
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 6,
  color: 'var(--text-primary)',
  fontFamily: '"DM Sans", sans-serif',
  fontSize: 13,
  outline: 'none',
}
