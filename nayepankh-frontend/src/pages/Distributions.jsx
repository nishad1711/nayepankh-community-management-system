import { useEffect, useState } from 'react'
import api from '../api/axios'
import Modal from '../components/Modal.jsx'
import { IconPlus, IconTrash } from '../components/Icons.jsx'

const emptyForm = { beneficiaryId: '', driveId: '', itemName: '', quantity: '', distributionDate: '' }

export default function Distributions() {
  const [items, setItems] = useState([])
  const [beneficiaries, setBeneficiaries] = useState([])
  const [drives, setDrives] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const load = () => {
    setLoading(true)
    setError('')
    Promise.all([api.get('/distributions/all'), api.get('/beneficiaries/all'), api.get('/drives/all')])
      .then(([dist, ben, drv]) => {
        setItems(dist.data)
        setBeneficiaries(ben.data)
        setDrives(drv.data)
      })
      .catch(() => setError('Could not load distributions.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const openCreate = () => {
    setForm({
      ...emptyForm,
      beneficiaryId: beneficiaries[0]?.id ?? '',
      driveId: drives[0]?.id ?? '',
    })
    setFormError('')
    setModalOpen(true)
  }

  const closeModal = () => setModalOpen(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.beneficiaryId || !form.driveId) {
      setFormError('Add a beneficiary and a drive before creating a distribution.')
      return
    }

    setSaving(true)
    setFormError('')

    try {
      const res = await api.post('/distributions/create', {
        itemName: form.itemName,
        quantity: form.quantity === '' ? null : Number(form.quantity),
        distributionDate: form.distributionDate,
      }, {
        params: {
          beneficiaryId: form.beneficiaryId,
          driveId: form.driveId,
        },
      })
      setItems((prev) => [...prev, res.data])
      setModalOpen(false)
    } catch {
      setFormError('Could not save this distribution. Please check the fields and try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this distribution record? This cannot be undone.')) return
    try {
      await api.delete(`/distributions/delete/${id}`)
      setItems((prev) => prev.filter((it) => it.id !== id))
    } catch {
      setError('Could not delete this distribution.')
    }
  }

  const noRefData = beneficiaries.length === 0 || drives.length === 0

  return (
    <div>
      <div className="page-header">
        <div>
          <p>What was handed out, to which beneficiary, as part of which drive.</p>
        </div>
        <button className="btn btn-accent" onClick={openCreate} disabled={noRefData}>
          <IconPlus /> Log distribution
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {!loading && noRefData && (
        <div className="alert alert-error">
          Add at least one beneficiary and one drive before logging a distribution.
        </div>
      )}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Item</th>
                <th>Quantity</th>
                <th>Date</th>
                <th>Beneficiary</th>
                <th>Drive</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="badge">{item.id}</td>
                  <td>{item.itemName}</td>
                  <td>{item.quantity}</td>
                  <td>{item.distributionDate}</td>
                  <td>{item.beneficiary?.name ?? '—'}</td>
                  <td>{item.drive?.title ?? '—'}</td>
                  <td>
                    <div className="col-actions">
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
                        <IconTrash /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {loading && <div className="loading-row">Loading distributions…</div>}
          {!loading && items.length === 0 && (
            <div className="empty-state">
              <h3>No distributions logged yet</h3>
              <p>Once supplies are given out, log them here.</p>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal title="Log distribution" onClose={closeModal}>
          {formError && <div className="alert alert-error">{formError}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="beneficiaryId">Beneficiary</label>
                <select id="beneficiaryId" name="beneficiaryId" value={form.beneficiaryId} onChange={handleChange} required>
                  {beneficiaries.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="driveId">Drive</label>
                <select id="driveId" name="driveId" value={form.driveId} onChange={handleChange} required>
                  {drives.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="itemName">Item</label>
                <input id="itemName" name="itemName" value={form.itemName} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="quantity">Quantity</label>
                <input id="quantity" name="quantity" type="number" min="0" value={form.quantity} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="distributionDate">Date</label>
                <input
                  id="distributionDate"
                  name="distributionDate"
                  type="date"
                  value={form.distributionDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving…' : 'Log distribution'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
