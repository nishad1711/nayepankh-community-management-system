import { useEffect, useState } from 'react'
import api from '../api/axios'
import Modal from '../components/Modal.jsx'
import { IconPlus, IconEdit, IconTrash } from '../components/Icons.jsx'

// NOTE: adjust these to match the values of your backend's
// `DriveCategory` enum (Entity/type/DriveCategory.java) if they differ.
const CATEGORIES = ['FOOD_DRIVE', 'CLOTHING_DRIVE', 'MEDICAL_CAMP', 'EDUCATION', 'BLOOD_DONATION', 'FUNDRAISER', 'OTHER']

const emptyForm = { title: '', date: '', location: '', category: CATEGORIES[0] }

export default function Drives() {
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
      .get('/drives/all')
      .then((res) => setItems(res.data))
      .catch(() => setError('Could not load drives.'))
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
      title: item.title ?? '',
      date: item.date ?? '',
      location: item.location ?? '',
      category: item.category ?? CATEGORIES[0],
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

    try {
      if (editing) {
        const res = await api.put(`/drives/update/${editing.id}`, form)
        setItems((prev) => prev.map((it) => (it.id === editing.id ? res.data : it)))
      } else {
        const res = await api.post('/drives/create', form)
        setItems((prev) => [...prev, res.data])
      }
      setModalOpen(false)
    } catch {
      setFormError('Could not save this drive. Please check the fields and try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this drive? This cannot be undone.')) return
    try {
      await api.delete(`/drives/delete/${id}`)
      setItems((prev) => prev.filter((it) => it.id !== id))
    } catch {
      setError('Could not delete this drive.')
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Donation and outreach drives organised by NayePankh.</p>
        </div>
        <button className="btn btn-accent" onClick={openCreate}>
          <IconPlus /> Add drive
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Date</th>
                <th>Location</th>
                <th>Category</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="badge">{item.id}</td>
                  <td>{item.title}</td>
                  <td>{item.date}</td>
                  <td>{item.location}</td>
                  <td>
                    <span className="badge">{item.category}</span>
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
          {loading && <div className="loading-row">Loading drives…</div>}
          {!loading && items.length === 0 && (
            <div className="empty-state">
              <h3>No drives yet</h3>
              <p>Create a drive so distributions can be linked to it.</p>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal title={editing ? 'Edit drive' : 'Add drive'} onClose={closeModal}>
          {formError && <div className="alert alert-error">{formError}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="title">Title</label>
                <input id="title" name="title" value={form.title} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="date">Date</label>
                <input id="date" name="date" type="date" value={form.date} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="location">Location</label>
                <input id="location" name="location" value={form.location} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="category">Category</label>
                <select id="category" name="category" value={form.category} onChange={handleChange}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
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
                {saving ? 'Saving…' : editing ? 'Save changes' : 'Add drive'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
