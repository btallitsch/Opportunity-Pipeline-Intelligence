/**
 * useOpportunities Hook
 * ─────────────────────
 * Central state management for all opportunity CRUD operations.
 * Persists to localStorage so data survives page refreshes.
 *
 * Exposed API:
 *   opportunities     – ranked array (highest score first)
 *   kpis              – computed KPI snapshot
 *   addOpportunity    – create a new opportunity
 *   updateOpportunity – edit an existing one
 *   deleteOpportunity – remove by id
 *   dismissFollowUp   – push follow-up date by N days
 *   closeOpportunity  – mark status = 'closed'
 */

import { useState, useEffect, useCallback } from 'react'
import { calculateScore, rankOpportunities, computeKPIs } from '../utils/scoring'
import { sampleOpportunities } from '../data/sampleData'

const STORAGE_KEY = 'pipeline_opportunities_v1'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // storage unavailable – continue in-memory only
  }
}

export function useOpportunities() {
  const [opportunities, setOpportunities] = useState(() => {
    const stored = loadFromStorage()
    return stored ?? sampleOpportunities
  })

  // Persist on every change
  useEffect(() => {
    saveToStorage(opportunities)
  }, [opportunities])

  const ranked = rankOpportunities(opportunities)
  const kpis   = computeKPIs(opportunities)

  // ── CREATE ──────────────────────────────────────────────
  const addOpportunity = useCallback((formData) => {
    const score = calculateScore({
      revenue:     formData.revenue,
      probability: formData.probability,
      strategic:   formData.strategic,
      effort:      formData.effort,
    })
    const newOpp = {
      ...formData,
      id:        crypto.randomUUID(),
      score,
      status:    'active',
      createdAt: new Date().toISOString(),
    }
    setOpportunities(prev => [...prev, newOpp])
    return newOpp
  }, [])

  // ── UPDATE ──────────────────────────────────────────────
  const updateOpportunity = useCallback((id, updates) => {
    setOpportunities(prev =>
      prev.map(opp => {
        if (opp.id !== id) return opp
        const merged = { ...opp, ...updates }
        // Re-score if any scoring factor changed
        const scoringKeys = ['revenue', 'probability', 'strategic', 'effort']
        if (scoringKeys.some(k => k in updates)) {
          merged.score = calculateScore({
            revenue:     merged.revenue,
            probability: merged.probability,
            strategic:   merged.strategic,
            effort:      merged.effort,
          })
        }
        return merged
      })
    )
  }, [])

  // ── DELETE ──────────────────────────────────────────────
  const deleteOpportunity = useCallback((id) => {
    setOpportunities(prev => prev.filter(o => o.id !== id))
  }, [])

  // ── FOLLOW-UP DISMISS ───────────────────────────────────
  const dismissFollowUp = useCallback((id, daysFromNow = 7) => {
    const newDate = new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0]
    updateOpportunity(id, { followUpDate: newDate })
  }, [updateOpportunity])

  // ── CLOSE ───────────────────────────────────────────────
  const closeOpportunity = useCallback((id) => {
    updateOpportunity(id, { status: 'closed' })
  }, [updateOpportunity])

  return {
    opportunities: ranked,
    kpis,
    addOpportunity,
    updateOpportunity,
    deleteOpportunity,
    dismissFollowUp,
    closeOpportunity,
  }
}
