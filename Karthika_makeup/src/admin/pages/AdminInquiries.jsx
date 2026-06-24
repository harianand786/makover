/**
 * Inquiries Management Page
 * – Searchable, filterable table
 * – Bulk delete
 * – Status update
 * – View detail modal
 * – WhatsApp + Email quick actions
 * – CSV Export
 * – Pagination
 */
import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { inquiryService } from '../services/inquiryService'
import { useDebounce } from '../hooks/useDebounce'
import {
  Badge, EmptyState, SkeletonRows, Modal,
  AdminBtn, PageHeader, AdminInput, AdminSelect
} from '../components/AdminUI'

const STATUSES = ['all', 'new', 'pending', 'confirmed', 'cancelled', 'completed']
const PER_PAGE = 15

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([])
  const [meta, setMeta] = useState({})
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState([]) // selected IDs for bulk delete
  const [viewItem, setViewItem] = useState(null)

  const debouncedSearch = useDebounce(search, 400)

  // ── Fetch inquiries ──────────────────────────────────────────
  const fetchInquiries = useCallback(async () => {
    setLoading(true)
    try {
      const params = {
        page,
        per_page: PER_PAGE,
        search: debouncedSearch || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
      }
      const { data } = await inquiryService.getAll(params)
      setInquiries(data.data || [])
      setMeta(data.meta || {})
    } catch {
      toast.error('Failed to load inquiries')
    } finally {
      setLoading(false)
    }
  }, [page, debouncedSearch, statusFilter])

  useEffect(() => { fetchInquiries() }, [fetchInquiries])

  // Reset page when filters change
  useEffect(() => { setPage(1) }, [debouncedSearch, statusFilter])

  // ── Select all / none ────────────────────────────────────────
  const allSelected = inquiries.length > 0 && selected.length === inquiries.length
  const toggleAll = () =>
    setSelected(allSelected ? [] : inquiries.map((i) => i.id))
  const toggleOne = (id) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])

  // ── Bulk delete ──────────────────────────────────────────────
  const handleBulkDelete = async () => {
    if (!selected.length) return
    if (!confirm(`Delete ${selected.length} inquiries? This cannot be undone.`)) return
    try {
      await inquiryService.bulkDelete(selected)
      toast.success(`Deleted ${selected.length} inquiries`)
      setSelected([])
      fetchInquiries()
    } catch {
      toast.error('Delete failed')
    }
  }

  // ── Status update ────────────────────────────────────────────
  const handleStatusChange = async (id, status) => {
    try {
      await inquiryService.updateStatus(id, status)
      toast.success('Status updated')
      fetchInquiries()
    } catch {
      toast.error('Failed to update status')
    }
  }

  // ── CSV export ───────────────────────────────────────────────
  const handleExport = async () => {
    try {
      const { data } = await inquiryService.exportCsv()
      const url = URL.createObjectURL(new Blob([data]))
      const a = document.createElement('a')
      a.href = url
      a.download = `inquiries-${Date.now()}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      toast.error('Export failed')
    }
  }

  return (
    <div>
      <PageHeader
        title="Inquiries"
        subtitle="Manage all client booking requests"
        actions={
          <>
            {selected.length > 0 && (
              <AdminBtn variant="danger" size="sm" onClick={handleBulkDelete}>
                Delete ({selected.length})
              </AdminBtn>
            )}
            <AdminBtn variant="outline" size="sm" onClick={handleExport}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Export CSV
            </AdminBtn>
          </>
        }
      />

      {/* ── Filters ─────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-[320px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-admin-text-light" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone…"
            className="w-full pl-8 pr-3 py-2 border border-admin-border rounded font-sans text-[12px] text-admin-text bg-admin-surface focus:outline-none focus:border-admin-primary transition-colors"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-admin-border rounded px-3 py-2 font-sans text-[12px] text-admin-text bg-admin-surface focus:outline-none focus:border-admin-primary"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* ── Table ───────────────────────────────────────────── */}
      <div className="bg-admin-surface border border-admin-border rounded shadow-admin-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-admin-bg border-b border-admin-border">
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="accent-admin-primary" />
                </th>
                {['Client', 'Phone', 'Email', 'Service', 'Event Date', 'Status', 'Created', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-sans text-[10px] font-medium text-admin-text-light uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-admin-border">
              {loading ? (
                <SkeletonRows count={8} cols={9} />
              ) : inquiries.length === 0 ? (
                <tr><td colSpan={9}><EmptyState message="No inquiries found" /></td></tr>
              ) : (
                inquiries.map((inq) => (
                  <motion.tr
                    key={inq.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-admin-bg transition-colors"
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selected.includes(inq.id)}
                        onChange={() => toggleOne(inq.id)}
                        className="accent-admin-primary"
                      />
                    </td>
                    <td className="px-4 py-3 font-sans text-[12px] font-medium text-admin-text whitespace-nowrap">{inq.name}</td>
                    <td className="px-4 py-3 font-sans text-[12px] text-admin-text-mid whitespace-nowrap">{inq.phone}</td>
                    <td className="px-4 py-3 font-sans text-[12px] text-admin-text-mid">{inq.email}</td>
                    <td className="px-4 py-3 font-sans text-[12px] text-admin-text-mid whitespace-nowrap">{inq.service}</td>
                    <td className="px-4 py-3 font-sans text-[11px] text-admin-text-light whitespace-nowrap">{formatDate(inq.date)}</td>
                    <td className="px-4 py-3">
                      <select
                        value={inq.status || 'new'}
                        onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                        className="border-0 bg-transparent font-sans text-[11px] text-admin-text focus:outline-none cursor-pointer"
                      >
                        {STATUSES.filter((s) => s !== 'all').map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 font-sans text-[11px] text-admin-text-light whitespace-nowrap">{formatDate(inq.created_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {/* View detail */}
                        <button
                          type="button"
                          onClick={() => setViewItem(inq)}
                          title="View details"
                          className="p-1.5 rounded text-admin-text-light hover:text-admin-primary hover:bg-admin-bg transition-colors"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                          </svg>
                        </button>
                        {/* WhatsApp */}
                        <a
                          href={`https://wa.me/${inq.phone?.replace(/\D/g, '')}?text=Hello ${encodeURIComponent(inq.name)}, thank you for your inquiry at Karthika Bridal Studio!`}
                          target="_blank"
                          rel="noreferrer"
                          title="WhatsApp"
                          className="p-1.5 rounded text-emerald-500 hover:bg-emerald-50 transition-colors"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.132.558 4.13 1.532 5.864L0 24l6.355-1.486A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm.029 21.818a9.78 9.78 0 0 1-5.022-1.382l-.36-.214-3.742.876.936-3.646-.235-.374A9.818 9.818 0 1 1 12.029 21.818z"/></svg>
                        </a>
                        {/* Email */}
                        <a
                          href={`mailto:${inq.email}?subject=Re: Your Inquiry at Karthika Bridal Studio`}
                          title="Email"
                          className="p-1.5 rounded text-sky-500 hover:bg-sky-50 transition-colors"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                        </a>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {meta.last_page > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-admin-border">
            <span className="font-sans text-[11px] text-admin-text-light">
              Showing {meta.from}–{meta.to} of {meta.total}
            </span>
            <div className="flex gap-1">
              {Array.from({ length: meta.last_page }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded font-sans text-[11px] transition-colors ${
                    p === page
                      ? 'bg-admin-primary text-white'
                      : 'text-admin-text-mid hover:bg-admin-bg'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Detail Modal ─────────────────────────────────── */}
      <Modal open={!!viewItem} onClose={() => setViewItem(null)} title="Inquiry Details" size="md">
        {viewItem && (
          <div className="space-y-4">
            {[
              { label: 'Client Name', value: viewItem.name },
              { label: 'Phone', value: viewItem.phone },
              { label: 'Email', value: viewItem.email },
              { label: 'Service', value: viewItem.service },
              { label: 'Event Date', value: formatDate(viewItem.date) },
              { label: 'Status', value: <Badge status={viewItem.status || 'new'} /> },
              { label: 'Submitted', value: formatDate(viewItem.created_at) },
            ].map((row) => (
              <div key={row.label} className="flex gap-4">
                <dt className="font-sans text-[11px] text-admin-text-light uppercase tracking-wider w-28 flex-shrink-0 pt-0.5">{row.label}</dt>
                <dd className="font-sans text-[13px] text-admin-text flex-1">{row.value}</dd>
              </div>
            ))}
            {viewItem.message && (
              <div>
                <dt className="font-sans text-[11px] text-admin-text-light uppercase tracking-wider mb-1">Message</dt>
                <dd className="font-sans text-[13px] text-admin-text bg-admin-bg rounded p-3 leading-relaxed">{viewItem.message}</dd>
              </div>
            )}
            <div className="flex gap-2 pt-2 border-t border-admin-border">
              <a
                href={`https://wa.me/${viewItem.phone?.replace(/\D/g, '')}?text=Hello ${encodeURIComponent(viewItem.name)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center bg-emerald-500 text-white py-2 rounded font-sans text-[12px] font-medium hover:bg-emerald-600 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${viewItem.email}`}
                className="flex-1 text-center bg-sky-500 text-white py-2 rounded font-sans text-[12px] font-medium hover:bg-sky-600 transition-colors"
              >
                Send Email
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}
