import { useEffect, useState } from 'react'
import api from '../api/axios'
import Modal from '../components/Modal.jsx'
import { IconPlus, IconEdit, IconTrash } from '../components/Icons.jsx'

// NOTE: adjust these to match the values of your backend's
// `NeedType` enum (Entity/type/NeedType.java) if they differ.
const NEED_TYPES = ['FOOD', 'CLOTHING', 'MEDICAL', 'EDUCATION', 'SHELTER', 'FINANCIAL', 'OTHER']

const emptyForm = { name: '', age: '', gender: '', location: '', needType: NEED_TYPES[0] }

export default function Beneficiaries() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const load = () => {
    setLoading(true)
    setError('')
    api
      .get('/beneficiaries/all')
      .then((res) => setItems(res.data))
      .catch(() => setError('Could not load beneficiaries.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setFormError('')
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      name: item.name ?? '',
      age: item.age ?? '',
      gender: item.gender ?? '',
      location: item.location ?? '',
      needType: item.needType ?? NEED_TYPES[0],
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
    setSaving(true)
    setFormError('')

    const payload = {
      ...form,
      age: form.age === '' ? null : Number(form.age),
    }

    try {
      if (editing) {
        const res = await api.put(`/beneficiaries/update/${editing.id}`, payload)
        setItems((prev) => prev.map((it) => (it.id === editing.id ? res.data : it)))
      } else {
        const res = await api.post('/beneficiaries/create', payload)
        setItems((prev) => [...prev, res.data])
      }
      setModalOpen(false)
    } catch {
      setFormError('Could not save this beneficiary. Please check the fields and try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this beneficiary? This cannot be undone.')) return
    try {
      await api.delete(`/beneficiaries/delete/${id}`)
      setItems((prev) => prev.filter((it) => it.id !== id))
    } catch {
      setError('Could not delete this beneficiary.')
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p>People NayePankh supports, along with what kind of help they need.</p>
        </div>
        <button className="btn btn-accent" onClick={openCreate}>
          <IconPlus /> Add beneficiary
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Location</th>
                <th>Need type</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="badge">{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.age}</td>
                  <td>{item.gender}</td>
                  <td>{item.location}</td>
                  <td>
                    <span className="badge">{item.needType}</span>
                  </td>
                  <td>
                    <div className="col-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(item)}>
                        <IconEdit /> Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
                        <IconTrash /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {loading && <div className="loading-row">Loading beneficiaries…</div>}
          {!loading && items.length === 0 && (
            <div className="empty-state">
              <h3>No beneficiaries yet</h3>
              <p>Add the first person NayePankh is supporting.</p>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal title={editing ? 'Edit beneficiary' : 'Add beneficiary'} onClose={closeModal}>
          {formError && <div className="alert alert-error">{formError}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="age">Age</label>
                <input id="age" name="age" type="number" min="0" value={form.age} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="gender">Gender</label>
                <input id="gender" name="gender" value={form.gender} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="location">Location</label>
                <input id="location" name="location" value={form.location} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="needType">Need type</label>
                <select id="needType" name="needType" value={form.needType} onChange={handleChange}>
                  {NEED_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving…' : editing ? 'Save changes' : 'Add beneficiary'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
