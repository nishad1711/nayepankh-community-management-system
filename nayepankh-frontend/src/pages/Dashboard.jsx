import { useEffect, useState } from 'react'
import api from '../api/axios'
import { IconHeart, IconUsers, IconBoxes, IconTruck, IconReport } from '../components/Icons.jsx'

// Turn keys like "totalBeneficiaries" or "active_drives" into "Total Beneficiaries".
function formatLabel(key) {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function iconFor(key) {
  const k = key.toLowerCase()
  if (k.includes('benefic')) return IconHeart
  if (k.includes('volunteer')) return IconUsers
  if (k.includes('drive')) return IconBoxes
  if (k.includes('distribut')) return IconTruck
  return IconReport
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api
      .get('/reports/summary')
      .then((res) => {
        if (active) setSummary(res.data)
      })
      .catch(() => {
        if (active) setError('Could not load the summary report from the server.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const entries = summary ? Object.entries(summary) : []

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 style={{ display: 'none' }}>Dashboard</h2>
          <p>
            A quick look at how many people, drives and distributions
            NayePankh is currently tracking.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading && <div className="loading-row">Loading summary…</div>}

      {!loading && !error && entries.length === 0 && (
        <div className="card">
          <div className="empty-state">
            <h3>No summary data yet</h3>
            <p>Once you add beneficiaries, volunteers and drives, totals will appear here.</p>
          </div>
        </div>
      )}

      {!loading && entries.length > 0 && (
        <div className="stat-grid">
          {entries.map(([key, value]) => {
            const Icon = iconFor(key)
            return (
              <div className="stat-card" key={key}>
                <div className="stat-label">
                  <Icon size={16} /> {formatLabel(key)}
                </div>
                <div className="stat-value">{value}</div>
              </div>
            )
          })}
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2>Getting started</h2>
        </div>
        <p style={{ color: 'var(--color-ink-soft)', margin: 0, lineHeight: 1.7 }}>
          Use the sidebar to add beneficiaries and volunteers, record donation
          drives, and log distributions as they happen. The Reports page
          mirrors the totals shown above.
        </p>
      </div>
    </div>
  )
}
