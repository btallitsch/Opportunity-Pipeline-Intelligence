/**
 * SCORING ENGINE
 * ──────────────
 * Calculates an opportunity score (0–100) based on four weighted dimensions:
 *
 *  - Revenue Potential  (35%)  How much money could this bring in?
 *  - Probability        (30%)  How likely is this to close / succeed?
 *  - Strategic Value    (20%)  Does this open doors, build brand, or diversify?
 *  - Effort Required    (15%)  Inverted — lower effort = higher score contribution
 *
 * Each raw input is 1–10. Weights are configurable via SCORE_WEIGHTS.
 */

export const SCORE_WEIGHTS = {
  revenue: 0.35,
  probability: 0.30,
  strategic: 0.20,
  effort: 0.15, // effort is INVERTED: low effort = high score
}

/**
 * Calculate the composite score for one opportunity.
 * @param {{ revenue: number, probability: number, strategic: number, effort: number }} factors
 * @returns {number} score 0–100
 */
export function calculateScore({ revenue, probability, strategic, effort }) {
  const effortScore = 10 - effort + 1 // invert: effort 1 → 10, effort 10 → 1

  const raw =
    revenue    * SCORE_WEIGHTS.revenue    +
    probability * SCORE_WEIGHTS.probability +
    strategic  * SCORE_WEIGHTS.strategic  +
    effortScore * SCORE_WEIGHTS.effort

  // raw is between 0 and 10, normalise to 0–100
  return Math.round((raw / 10) * 100)
}

/**
 * Return a human-readable tier based on score.
 * @param {number} score
 * @returns {{ label: string, css: string, barCss: string }}
 */
export function scoreTier(score) {
  if (score >= 80) return { label: 'Excellent',  css: 'score-excellent', barCss: 'bar-excellent' }
  if (score >= 60) return { label: 'Good',        css: 'score-good',      barCss: 'bar-good'      }
  if (score >= 40) return { label: 'Fair',        css: 'score-fair',      barCss: 'bar-fair'      }
  return              { label: 'Low Priority', css: 'score-low',       barCss: 'bar-low'       }
}

/**
 * Sort opportunities by score descending.
 * @param {Array} opportunities
 * @returns {Array} sorted copy
 */
export function rankOpportunities(opportunities) {
  return [...opportunities].sort((a, b) => b.score - a.score)
}

/**
 * Aggregate KPI stats from the full opportunity list.
 * @param {Array} opportunities
 * @returns {object}
 */
export function computeKPIs(opportunities) {
  if (!opportunities.length) {
    return {
      total: 0,
      avgScore: 0,
      topScore: 0,
      totalRevenuePotential: 0,
      byType: {},
      highPriority: 0,
      overdueFollowUps: 0,
    }
  }

  const scores = opportunities.map(o => o.score)
  const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  const topScore = Math.max(...scores)

  const totalRevenuePotential = opportunities.reduce(
    (sum, o) => sum + (o.estimatedValue || 0),
    0
  )

  const byType = opportunities.reduce((acc, o) => {
    acc[o.type] = (acc[o.type] || 0) + 1
    return acc
  }, {})

  const highPriority = opportunities.filter(o => o.score >= 70).length

  const today = new Date()
  const overdueFollowUps = opportunities.filter(o => {
    if (!o.followUpDate) return false
    return new Date(o.followUpDate) < today && o.status !== 'closed'
  }).length

  return {
    total: opportunities.length,
    avgScore,
    topScore,
    totalRevenuePotential,
    byType,
    highPriority,
    overdueFollowUps,
  }
}
