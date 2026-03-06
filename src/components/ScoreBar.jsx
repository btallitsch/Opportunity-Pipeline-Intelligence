/**
 * ScoreBar Component
 * ──────────────────
 * Animated horizontal bar visualising a 0–100 score.
 * Color tier is derived from the score value automatically.
 */

import React, { useRef, useEffect } from 'react'
import { scoreTier } from '../utils/scoring'

export default function ScoreBar({ score, height = 4, showLabel = false }) {
  const { css, barCss } = scoreTier(score)
  const barRef = useRef(null)

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.setProperty('--target-width', `${score}%`)
    }
  }, [score])

  return (
    <div>
      {showLabel && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 4,
            fontSize: 11,
            fontFamily: '"JetBrains Mono", monospace',
          }}
        >
          <span style={{ color: 'var(--text-muted)' }}>SCORE</span>
          <span className={css} style={{ fontWeight: 700 }}>{score}</span>
        </div>
      )}
      <div
        style={{
          width: '100%',
          height,
          background: 'var(--bg-elevated)',
          borderRadius: height,
          overflow: 'hidden',
        }}
      >
        <div
          ref={barRef}
          className={`score-bar ${barCss}`}
          style={{
            height: '100%',
            width: 0,
            borderRadius: height,
            '--target-width': `${score}%`,
          }}
        />
      </div>
    </div>
  )
}
