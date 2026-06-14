import { useEffect, useState } from 'react'
import api from '../api/axios'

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

export default function Reports() {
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
  const total = entries.reduce((sum, [, value]) => sum + (Number(value) || 0), 0)

  return (
    <div>
      <div className="page-header">
        <div>
          <p>A single snapshot of totals across NayePankh's records.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading && <div className="loading-row">Loading report…</div>}

      {!loading && !error && entries.length === 0 && (
        <div className="card">
          <div className="empty-state">
            <h3>Nothing to report yet</h3>
            <p>Totals will appear here once data has been added.</p>
          </div>
        </div>
      )}

      {!loading && entries.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2>Summary report</h2>
            <span className="badge">Combined total: {total}</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Count</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {entries.map(([key, value]) => {
                  const numeric = Number(value) || 0
                  const share = total > 0 ? Math.round((numeric / total) * 100) : 0
                  return (
                    <tr key={key}>
                      <td>{formatLabel(key)}</td>
                      <td className="badge">{value}</td>
                      <td>
                        <div
                          aria-hidden="true"
                          style={{
                            background: 'var(--color-sage)',
                            borderRadius: '999px',
                            height: '8px',
                            width: '160px',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              background: 'var(--color-accent)',
                              height: '100%',
                              width: `${share}%`,
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
