/**
 * Events / Projects Management Page
 * – List upcoming bridal events
 * – Create / Edit event form
 * – Status tracker
 * – Timeline view toggle
 */
import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { eventService } from '../services/eventService'
import { Badge, EmptyState, SkeletonRows, Modal, AdminBtn, PageHeader, AdminInput, AdminSelect } from '../components/AdminUI'

const EVENT_TYPES = ['Bridal', 'Engagement', 'Reception', 'Party', 'Editorial', 'Other']
const EVENT_STATUSES = ['confirmed', 'pending', 'completed', 'cancelled']

const BLANK_EVENT = {
  client_name: '',
  client_phone: '',
  client_email: '',
  event_type: 'Bridal',
  event_date: '',
  event_time: '',
  venue: '',
  status: 'pending',
  artist: '',
  notes: '',
}

export default function AdminEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(BLANK_EVENT)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [view, setView] = useState('list') // 'list' | 'timeline'

  // ── Fetch ────────────────────────────────────────────────────
  const fetchEvents = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await eventService.getAll({ upcoming: 1 })
      setEvents(data.data || [])
    } catch {
      toast.error('Failed to load events')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchEvents() }, [fetchEvents])

  // ── Save ─────────────────────────────────────────────────────
  const handleSave = async () => {
    setSaving(true)
    try {
      if (editId) {
        await eventService.update(editId, form)
        toast.success('Event updated')
      } else {
        await eventService.create(form)
        toast.success('Event created')
      }
      setShowForm(false)
      setEditId(null)
      setForm(BLANK_EVENT)
      fetchEvents()
    } catch {
      toast.error('Save failed')
    } finally {
      setSaving(false)
    }
  }

  // ── Delete ───────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!confirm('Delete this event?')) return
    try {
      await eventService.delete(id)
      toast.success('Event deleted')
      fetchEvents()
    } catch {
      toast.error('Delete failed')
    }
  }

  const openEdit = (ev) => {
    setForm({ ...BLANK_EVENT, ...ev })
    setEditId(ev.id)
    setShowForm(true)
  }

  return (
    <div>
      <PageHeader
        title="Events & Projects"
        subtitle="Upcoming bridal events and shoot schedule"
        actions={
          <div className="flex gap-2">
            {/* View toggle */}
            <div className="flex border border-admin-border rounded overflow-hidden">
              {['list', 'timeline'].map((v) => (
                <button key={v} type="button" onClick={() => setView(v)}
                  className={`px-3 py-1.5 font-sans text-[11px] transition-colors ${view === v ? 'bg-admin-primary text-white' : 'bg-admin-surface text-admin-text-mid hover:bg-admin-bg'}`}>
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>
            <AdminBtn variant="primary" onClick={() => { setForm(BLANK_EVENT); setEditId(null); setShowForm(true) }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Event
            </AdminBtn>
          </div>
        }
      />

      {/* ── List View ──────────────────────────────────────── */}
      {view === 'list' && (
        <div className="bg-admin-surface border border-admin-border rounded shadow-admin-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-admin-bg border-b border-admin-border">
                {['Client', 'Event Type', 'Date & Time', 'Venue', 'Artist', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-sans text-[10px] font-medium text-admin-text-light uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-admin-border">
              {loading ? (
                <SkeletonRows count={6} cols={7} />
              ) : events.length === 0 ? (
                <tr><td colSpan={7}>
                  <EmptyState
                    message="No upcoming events"
                    action={<AdminBtn variant="primary" size="sm" onClick={() => setShowForm(true)}>Add First Event</AdminBtn>}
                  />
                </td></tr>
              ) : (
                events.map((ev) => (
                  <motion.tr key={ev.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-admin-bg transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-sans text-[12px] font-medium text-admin-text">{ev.client_name}</div>
                      <div className="font-sans text-[11px] text-admin-text-light">{ev.client_phone}</div>
                    </td>
                    <td className="px-4 py-3"><Badge status={ev.event_type?.toLowerCase()} /></td>
                    <td className="px-4 py-3">
                      <div className="font-sans text-[12px] text-admin-text whitespace-nowrap">{formatDate(ev.event_date)}</div>
                      <div className="font-sans text-[11px] text-admin-text-light">{ev.event_time}</div>
                    </td>
                    <td className="px-4 py-3 font-sans text-[12px] text-admin-text-mid max-w-[160px] truncate">{ev.venue || '—'}</td>
                    <td className="px-4 py-3 font-sans text-[12px] text-admin-text-mid">{ev.artist || '—'}</td>
                    <td className="px-4 py-3"><Badge status={ev.status} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(ev)} title="Edit" className="p-1.5 rounded text-admin-text-light hover:text-admin-primary hover:bg-admin-bg transition-colors">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                        </button>
                        <button onClick={() => handleDelete(ev.id)} title="Delete" className="p-1.5 rounded text-admin-text-light hover:text-admin-danger hover:bg-red-50 transition-colors">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2" /></svg>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Timeline View ──────────────────────────────────── */}
      {view === 'timeline' && (
        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-admin-border" />

          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="relative mb-6 animate-pulse">
                <div className="absolute -left-6 w-4 h-4 rounded-full bg-admin-border" />
                <div className="bg-admin-surface border border-admin-border rounded p-4">
                  <div className="h-3 bg-admin-border rounded w-1/3 mb-2" />
                  <div className="h-3 bg-admin-border rounded w-2/3" />
                </div>
              </div>
            ))
          ) : events.length === 0 ? (
            <EmptyState message="No events to show" />
          ) : (
            events.map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.22 }}
                className="relative mb-6"
              >
                {/* Timeline dot */}
                <div className={`absolute -left-6 w-4 h-4 rounded-full border-2 bg-admin-surface ${ev.status === 'confirmed' ? 'border-admin-success' : ev.status === 'completed' ? 'border-admin-primary' : ev.status === 'cancelled' ? 'border-admin-danger' : 'border-admin-accent'}`} />

                <div className="bg-admin-surface border border-admin-border rounded p-4 hover:shadow-admin-md transition-shadow">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-sans text-[13px] font-semibold text-admin-text">{ev.client_name}</span>
                        <Badge status={ev.status} />
                        <span className="font-sans text-[11px] text-admin-accent">{ev.event_type}</span>
                      </div>
                      <div className="font-sans text-[12px] text-admin-text-mid">
                        📅 {formatDate(ev.event_date)} {ev.event_time && `· ${ev.event_time}`}
                      </div>
                      {ev.venue && <div className="font-sans text-[11px] text-admin-text-light mt-1">📍 {ev.venue}</div>}
                      {ev.notes && <div className="font-sans text-[11px] text-admin-text-light mt-1 italic">{ev.notes}</div>}
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <button onClick={() => openEdit(ev)} className="p-1.5 rounded text-admin-text-light hover:text-admin-primary hover:bg-admin-bg transition-colors">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {/* ── Event Form Modal ─────────────────────────────── */}
      <Modal open={showForm} onClose={() => setShowForm(false)} title={editId ? 'Edit Event' : 'New Event'} size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <AdminInput label="Client Name *" value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} placeholder="Full Name" />
            <AdminInput label="Phone" value={form.client_phone} onChange={(e) => setForm({ ...form, client_phone: e.target.value })} placeholder="+91" />
            <AdminInput label="Email" type="email" value={form.client_email} onChange={(e) => setForm({ ...form, client_email: e.target.value })} />
            <div>
              <label className="block font-sans text-[11px] text-admin-text-mid mb-1.5 font-medium uppercase tracking-wider">Event Type</label>
              <select value={form.event_type} onChange={(e) => setForm({ ...form, event_type: e.target.value })}
                className="w-full border border-admin-border rounded px-3 py-2 font-sans text-[13px] text-admin-text bg-admin-surface focus:outline-none focus:border-admin-primary">
                {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <AdminInput label="Event Date *" type="date" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} />
            <AdminInput label="Event Time" type="time" value={form.event_time} onChange={(e) => setForm({ ...form, event_time: e.target.value })} />
            <AdminInput label="Venue" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} placeholder="Wedding hall / Location" className="col-span-2" />
            <AdminInput label="Makeup Artist" value={form.artist} onChange={(e) => setForm({ ...form, artist: e.target.value })} placeholder="Karthika / Team member" />
            <div>
              <label className="block font-sans text-[11px] text-admin-text-mid mb-1.5 font-medium uppercase tracking-wider">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full border border-admin-border rounded px-3 py-2 font-sans text-[13px] text-admin-text bg-admin-surface focus:outline-none focus:border-admin-primary">
                {EVENT_STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-sans text-[11px] text-admin-text-mid uppercase tracking-wider mb-1.5">Notes</label>
            <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3} placeholder="Special instructions, brief details…"
              className="w-full border border-admin-border rounded px-3 py-2 font-sans text-[13px] text-admin-text bg-admin-surface focus:outline-none focus:border-admin-primary resize-none" />
          </div>

          <div className="flex gap-2 pt-2">
            <AdminBtn variant="outline" className="flex-1" onClick={() => setShowForm(false)}>Cancel</AdminBtn>
            <AdminBtn variant="primary" className="flex-1" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving…' : editId ? 'Update Event' : 'Create Event'}
            </AdminBtn>
          </div>
        </div>
      </Modal>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}
