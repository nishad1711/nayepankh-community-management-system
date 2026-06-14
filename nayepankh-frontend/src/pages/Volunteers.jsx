import { useEffect, useState } from 'react'
import api from '../api/axios'
import Modal from '../components/Modal.jsx'
import { IconPlus, IconEdit, IconTrash } from '../components/Icons.jsx'

const emptyForm = { name: '', email: '', phone: '', skills: '' }

export default function Volunteers() {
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
      .get('/volunteers/all')
      .then((res) => setItems(res.data))
      .catch(() => setError('Could not load volunteers.'))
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
      email: item.email ?? '',
      phone: item.phone ?? '',
      skills: item.skills ?? '',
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
        const res = await api.put(`/volunteers/update/${editing.id}`, form)
        setItems((prev) => prev.map((it) => (it.id === editing.id ? res.data : it)))
      } else {
        const res = await api.post('/volunteers/create', form)
        setItems((prev) => [...prev, res.data])
      }
      setModalOpen(false)
    } catch {
      setFormError('Could not save this volunteer. Please check the fields and try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this volunteer? This cannot be undone.')) return
    try {
      await api.delete(`/volunteers/delete/${id}`)
      setItems((prev) => prev.filter((it) => it.id !== id))
    } catch {
      setError('Could not remove this volunteer.')
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p>The people who give their time to make drives and distributions happen.</p>
        </div>
        <button className="btn btn-accent" onClick={openCreate}>
          <IconPlus /> Add volunteer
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
                <th>Email</th>
                <th>Phone</th>
                <th>Skills</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="badge">{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{item.skills}</td>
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
          {loading && <div className="loading-row">Loading volunteers…</div>}
          {!loading && items.length === 0 && (
            <div className="empty-state">
              <h3>No volunteers yet</h3>
              <p>Add the first person who'll help run a drive.</p>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal title={editing ? 'Edit volunteer' : 'Add volunteer'} onClose={closeModal}>
          {formError && <div className="alert alert-error">{formError}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="skills">Skills</label>
                <input
                  id="skills"
                  name="skills"
                  placeholder="e.g. First aid, driving, cooking"
                  value={form.skills}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving…' : editing ? 'Save changes' : 'Add volunteer'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
