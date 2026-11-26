import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, ChevronUp, ChevronDown, X, Check } from 'lucide-react'
import { useIsMobile } from '../../hooks/useIsMobile'

const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'
const ACCENT = '#0FA3B1'

const CATEGORY_OPTIONS = [
  'IFRS Standards',
  'Qatar Regulatory',
  'Global Standards',
]

const TYPE_OPTIONS = ['Standard', 'Guide', 'Guidance', 'PDF', 'Platform', 'Reference', 'Article']
const COLOR_OPTIONS = ['emerald', 'blue', 'purple']

const EMPTY_FORM = {
  title: '', description: '', url: '', source: '',
  item_type: 'Guide', category: 'IFRS Standards',
  color: 'emerald', is_published: true, order: 0,
}

function getToken() {
  return localStorage.getItem('ecoveritas_admin_token') || ''
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`,
  }
}

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api') + '/content/admin/resources'

export default function ResourcesAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const isMobile = useIsMobile()

  const fetchItems = () => {
    setLoading(true)
    fetch(`${API}/`, { headers: authHeaders() })
      .then(r => r.json())
      .then(data => { setItems(Array.isArray(data) ? data : []); setLoading(false) })
      .catch(() => { setError('Failed to load resources.'); setLoading(false) })
  }

  useEffect(() => { fetchItems() }, [])

  const openCreate = () => {
    setForm({ ...EMPTY_FORM, order: items.length })
    setEditingId(null)
    setShowForm(true)
  }

  const openEdit = (item) => {
    setForm({
      title: item.title, description: item.description,
      url: item.url, source: item.source,
      item_type: item.item_type, category: item.category,
      color: item.color, is_published: item.is_published, order: item.order,
    })
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    const url = editingId ? `${API}/${editingId}/` : `${API}/`
    const method = editingId ? 'PUT' : 'POST'
    try {
      const res = await fetch(url, { method, headers: authHeaders(), body: JSON.stringify(form) })
      if (!res.ok) throw new Error()
      setShowForm(false)
      fetchItems()
    } catch {
      alert('Save failed. Check your connection and permissions.')
    }
    setSaving(false)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resource?')) return
    await fetch(`${API}/${id}/`, { method: 'DELETE', headers: authHeaders() })
    fetchItems()
  }

  const move = async (index, direction) => {
    const newItems = [...items]
    const target = index + direction
    if (target < 0 || target >= newItems.length) return
    ;[newItems[index], newItems[target]] = [newItems[target], newItems[index]]
    const reorder = newItems.map((item, i) => ({ id: item.id, order: i }))
    await fetch(`${API.replace('/resources', '/resources/reorder')}/`, {
      method: 'POST', headers: authHeaders(), body: JSON.stringify(reorder),
    })
    fetchItems()
  }

  const inputStyle = {
    width: '100%', padding: '10px 12px', borderRadius: 8,
    backgroundColor: BG, border: `1px solid ${BORDER}`,
    color: WHITE, fontSize: 13, outline: 'none', boxSizing: 'border-box',
  }

  return (
    <div style={{ padding: isMobile ? '20px 16px' : '32px 40px', maxWidth: 1100 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: WHITE, margin: 0 }}>Resources</h1>
          <p style={{ fontSize: 13, color: MUTED, margin: '4px 0 0' }}>Manage resource items shown on the Resources page.</p>
        </div>
        <button
          onClick={openCreate}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
          <Plus style={{ width: 16, height: 16 }} /> Add New Resource
        </button>
      </div>

      {error && <p style={{ color: '#EF4444', fontSize: 13 }}>{error}</p>}
      {loading && <p style={{ color: MUTED, fontSize: 13 }}>Loading…</p>}

      {/* Form modal */}
      {showForm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: 32, width: '100%', maxWidth: 600, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: WHITE, margin: 0 }}>{editingId ? 'Edit Resource' : 'Add Resource'}</h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: MUTED }}>
                <X style={{ width: 20, height: 20 }} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              {[
                { label: 'Title', key: 'title', type: 'text' },
                { label: 'URL', key: 'url', type: 'url' },
                { label: 'Source', key: 'source', type: 'text' },
                { label: 'Order', key: 'order', type: 'number' },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: MUTED, marginBottom: 6, letterSpacing: '0.08em' }}>{f.label.toUpperCase()}</label>
                  <input type={f.type} required={f.key !== 'order'} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: f.type === 'number' ? Number(e.target.value) : e.target.value }))} style={inputStyle} />
                </div>
              ))}

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: MUTED, marginBottom: 6, letterSpacing: '0.08em' }}>DESCRIPTION</label>
                <textarea rows={3} required value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} style={{ ...inputStyle, resize: 'vertical' }} />
              </div>

              {[
                { label: 'Category', key: 'category', options: CATEGORY_OPTIONS },
                { label: 'Type', key: 'item_type', options: TYPE_OPTIONS },
                { label: 'Color', key: 'color', options: COLOR_OPTIONS },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: MUTED, marginBottom: 6, letterSpacing: '0.08em' }}>{f.label.toUpperCase()}</label>
                  <select value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} style={{ ...inputStyle, appearance: 'none' }}>
                    {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}

              <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                <input type="checkbox" id="is_published_r" checked={form.is_published} onChange={e => setForm(p => ({ ...p, is_published: e.target.checked }))} style={{ width: 16, height: 16, accentColor: ACCENT }} />
                <label htmlFor="is_published_r" style={{ fontSize: 13, color: WHITE }}>Published</label>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" disabled={saving} style={{ flex: 1, padding: '12px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, color: '#000', fontSize: 14, fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer' }}>
                  {saving ? 'Saving…' : 'Save'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} style={{ padding: '12px 20px', borderRadius: 10, border: `1px solid ${BORDER}`, backgroundColor: CARD2, color: MUTED, fontSize: 14, cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      {!loading && !error && (
        <div style={{ overflowX: 'auto' }}>
        <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                {['Order', 'Title', 'Category', 'Type', 'Published', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: '0.08em' }}>{h.toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={item.id} style={{ borderBottom: `1px solid ${BORDER}` }}>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <button onClick={() => move(index, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: MUTED, padding: 2 }}><ChevronUp style={{ width: 14, height: 14 }} /></button>
                      <button onClick={() => move(index, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: MUTED, padding: 2 }}><ChevronDown style={{ width: 14, height: 14 }} /></button>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: WHITE, maxWidth: 240 }}>
                    <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                    <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{item.source}</div>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: MUTED }}>{item.category}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: MUTED }}>{item.item_type}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: item.is_published ? ACCENT + '20' : '#EF444415', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {item.is_published
                        ? <Check style={{ width: 12, height: 12, color: ACCENT }} />
                        : <X style={{ width: 12, height: 12, color: '#EF4444' }} />}
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => openEdit(item)} style={{ padding: '6px 10px', borderRadius: 8, border: `1px solid ${BORDER}`, backgroundColor: CARD2, cursor: 'pointer', color: WHITE }}>
                        <Edit2 style={{ width: 13, height: 13 }} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #EF444430', backgroundColor: '#EF444410', cursor: 'pointer', color: '#EF4444' }}>
                        <Trash2 style={{ width: 13, height: 13 }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '32px 16px', textAlign: 'center', color: MUTED, fontSize: 13 }}>No resources yet. Click "Add New Resource" to get started.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        </div>
      )}
    </div>
  )
}
