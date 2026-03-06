/**
 * SAMPLE DATA
 * ───────────
 * Pre-seeded opportunities for first-run experience.
 * Each object matches the Opportunity schema used throughout the app.
 */

import { calculateScore } from '../utils/scoring'

const raw = [
  {
    id: '1',
    title: 'Commercial Fleet Deal',
    type: 'Deal',
    company: 'Nationwide Logistics Co.',
    revenue: 9,
    probability: 8,
    strategic: 7,
    effort: 4,
    estimatedValue: 120000,
    status: 'active',
    notes: 'Decision maker confirmed budget. Final proposal due next week.',
    followUpDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'SaaS Consulting Contract',
    type: 'Deal',
    company: 'TechForward Inc.',
    revenue: 8,
    probability: 7,
    strategic: 8,
    effort: 5,
    estimatedValue: 85000,
    status: 'active',
    notes: 'Three-month engagement. Strong technical fit. Reference check in progress.',
    followUpDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Local Partnership – City Retail',
    type: 'Partnership',
    company: 'Downtown Retail Alliance',
    revenue: 5,
    probability: 7,
    strategic: 8,
    effort: 3,
    estimatedValue: 40000,
    status: 'active',
    notes: 'Low revenue but opens regional brand presence. Easy to execute.',
    followUpDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    title: 'Enterprise Software Rollout',
    type: 'Project',
    company: 'MediCorp Systems',
    revenue: 10,
    probability: 5,
    strategic: 9,
    effort: 9,
    estimatedValue: 200000,
    status: 'active',
    notes: 'High upside but procurement is slow. Long sales cycle expected.',
    followUpDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // overdue
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    title: 'Angel Round Investment',
    type: 'Investment',
    company: 'Stealth Fintech Startup',
    revenue: 7,
    probability: 4,
    strategic: 10,
    effort: 6,
    estimatedValue: 50000,
    status: 'active',
    notes: 'Early stage. Team is strong. Market timing uncertain.',
    followUpDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const sampleOpportunities = raw.map(o => ({
  ...o,
  score: calculateScore({
    revenue: o.revenue,
    probability: o.probability,
    strategic: o.strategic,
    effort: o.effort,
  }),
}))
