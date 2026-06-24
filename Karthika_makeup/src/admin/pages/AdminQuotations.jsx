/**
 * Quotation Management Page
 * – List quotations
 * – Create/edit quotation with dynamic line items
 * – GST calculator
 * – Send via email / WhatsApp
 * – PDF download
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { quotationService } from '../services/quotationService'
import {
  Badge,
  EmptyState,
  SkeletonRows,
  Modal,
  AdminBtn,
  PageHeader,
  AdminInput,
} from '../components/AdminUI'

const SERVICES = [
  { label: 'Bridal Makeup', price: 18000 },
  { label: 'Engagement Makeup', price: 5000 },
  { label: 'Party Makeup', price: 3500 },
  { label: 'Editorial Makeup', price: 4500 },
  { label: 'HD Makeup', price: 4000 },
  { label: 'Hair Styling', price: 2500 },
]

const createBlankQuotation = () => ({
  client_name: '',
  client_email: '',
  client_phone: '',
  event_date: '',
  items: [{ description: '', qty: 1, price: 0 }],
  gst_percent: 18,
  additional_charges: 0,
  notes: '',
  expiry_date: '',
  payment_terms: '50% advance, balance on event day',
})

export default function AdminQuotations() {
  const [quotations, setQuotations] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(createBlankQuotation())
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  const fetchQuotations = useCallback(async () => {
    setLoading(true)

    try {
      const { data } = await quotationService.getAll()
      setQuotations(data.data || [])
    } catch {
      toast.error('Failed to load quotations')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchQuotations()
  }, [fetchQuotations])

  const addItem = () => {
    setForm((current) => ({
      ...current,
      items: [
        ...current.items,
        {
          description: '',
          qty: 1,
          price: 0,
        },
      ],
    }))
  }

  const removeItem = (index) => {
    setForm((current) => ({
      ...current,
      items: current.items.filter((_, itemIndex) => itemIndex !== index),
    }))
  }

  const updateItem = (index, field, value) => {
    setForm((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    }))
  }

  const addPreset = (service) => {
    setForm((current) => ({
      ...current,
      items: [
        ...current.items,
        {
          description: service.label,
          qty: 1,
          price: service.price,
        },
      ],
    }))
  }

  const subtotal = useMemo(() => {
    return form.items.reduce((sum, item) => {
      return sum + Number(item.qty || 0) * Number(item.price || 0)
    }, 0)
  }, [form.items])

  const gst = useMemo(() => {
    return (subtotal * Number(form.gst_percent || 0)) / 100
  }, [subtotal, form.gst_percent])

  const additional = Number(form.additional_charges || 0)
  const total = subtotal + gst + additional

  const openCreateModal = () => {
    setForm(createBlankQuotation())
    setEditId(null)
    setShowForm(true)
  }

  const openEditModal = (quotation) => {
    setForm({
      ...createBlankQuotation(),
      ...quotation,
      items:
        quotation.items?.length > 0
          ? quotation.items
          : [{ description: '', qty: 1, price: 0 }],
    })

    setEditId(quotation.id)
    setShowForm(true)
  }

  const closeModal = () => {
    setShowForm(false)
    setEditId(null)
    setForm(createBlankQuotation())
  }

  const handleSave = async () => {
    if (!form.client_name.trim()) {
      toast.error('Client name is required')
      return
    }

    setSaving(true)

    try {
      const payload = {
        ...form,
        subtotal,
        gst_amount: gst,
        total,
      }

      if (editId) {
        await quotationService.update(editId, payload)
        toast.success('Quotation updated')
      } else {
        await quotationService.create(payload)
        toast.success('Quotation created')
      }

      closeModal()
      fetchQuotations()
    } catch {
      toast.error('Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handlePdf = async (id) => {
    try {
      const { data } = await quotationService.downloadPdf(id)

      const url = URL.createObjectURL(
        new Blob([data], { type: 'application/pdf' })
      )

      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `quotation-${id}.pdf`
      anchor.click()

      URL.revokeObjectURL(url)
    } catch {
      toast.error('PDF download failed')
    }
  }

  const handleSendEmail = async (id) => {
    try {
      await quotationService.sendEmail(id)
      toast.success('Quotation emailed to client')
    } catch {
      toast.error('Email failed')
    }
  }

  return (
    <div className="w-full">
      <PageHeader
        title="Quotations"
        subtitle="Create and manage bridal quotations"
        actions={
          <AdminBtn variant="primary" onClick={openCreateModal}>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            New Quotation
          </AdminBtn>
        }
      />

      <div className="bg-admin-surface border border-admin-border rounded shadow-admin-sm overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px]">
            <thead>
              <tr className="bg-admin-bg border-b border-admin-border">
                {[
                  '#',
                  'Client',
                  'Event Date',
                  'Total',
                  'Status',
                  'Created',
                  'Actions',
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3 text-left font-sans text-[10px] font-medium text-admin-text-light uppercase tracking-wider whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-admin-border">
              {loading ? (
                <SkeletonRows count={6} cols={7} />
              ) : quotations.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <EmptyState
                      message="No quotations yet"
                      action={
                        <AdminBtn
                          variant="primary"
                          size="sm"
                          onClick={openCreateModal}
                        >
                          Create First Quotation
                        </AdminBtn>
                      }
                    />
                  </td>
                </tr>
              ) : (
                quotations.map((quotation) => (
                  <tr
                    key={quotation.id}
                    className="hover:bg-admin-bg transition-colors"
                  >
                    <td className="px-4 py-3 font-sans text-[11px] text-admin-text-light whitespace-nowrap">
                      #{quotation.id}
                    </td>

                    <td className="px-4 py-3">
                      <div className="font-sans text-[12px] font-medium text-admin-text whitespace-nowrap">
                        {quotation.client_name || '—'}
                      </div>
                      <div className="font-sans text-[11px] text-admin-text-light whitespace-nowrap">
                        {quotation.client_phone || '—'}
                      </div>
                    </td>

                    <td className="px-4 py-3 font-sans text-[12px] text-admin-text-mid whitespace-nowrap">
                      {formatDate(quotation.event_date)}
                    </td>

                    <td className="px-4 py-3 font-sans text-[12px] font-medium text-admin-text whitespace-nowrap">
                      ₹{Number(quotation.total || 0).toLocaleString('en-IN')}
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      <Badge status={quotation.status || 'draft'} />
                    </td>

                    <td className="px-4 py-3 font-sans text-[11px] text-admin-text-light whitespace-nowrap">
                      {formatDate(quotation.created_at)}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex gap-1 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(quotation)}
                          title="Edit"
                          className="p-1.5 rounded text-admin-text-light hover:text-admin-primary hover:bg-admin-bg transition-colors"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => handlePdf(quotation.id)}
                          title="Download PDF"
                          className="p-1.5 rounded text-admin-text-light hover:text-admin-danger hover:bg-red-50 transition-colors"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSendEmail(quotation.id)}
                          title="Send Email"
                          className="p-1.5 rounded text-admin-text-light hover:text-sky-500 hover:bg-sky-50 transition-colors"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={showForm}
        onClose={closeModal}
        title={editId ? 'Edit Quotation' : 'New Quotation'}
        size="xl"
      >
        <div className="space-y-5 max-h-[75vh] sm:max-h-[80vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AdminInput
              label="Client Name *"
              value={form.client_name}
              onChange={(event) =>
                setForm({ ...form, client_name: event.target.value })
              }
              placeholder="Full Name"
              required
            />

            <AdminInput
              label="Phone"
              value={form.client_phone}
              onChange={(event) =>
                setForm({ ...form, client_phone: event.target.value })
              }
              placeholder="+91 98765 43210"
            />

            <AdminInput
              label="Email"
              type="email"
              value={form.client_email}
              onChange={(event) =>
                setForm({ ...form, client_email: event.target.value })
              }
              placeholder="client@email.com"
            />

            <AdminInput
              label="Event Date"
              type="date"
              value={form.event_date}
              onChange={(event) =>
                setForm({ ...form, event_date: event.target.value })
              }
            />
          </div>

          <div>
            <p className="font-sans text-[11px] text-admin-text-mid uppercase tracking-wider mb-2">
              Quick Add Services
            </p>

            <div className="flex flex-wrap gap-2">
              {SERVICES.map((service) => (
                <button
                  key={service.label}
                  type="button"
                  onClick={() => addPreset(service)}
                  className="px-3 py-1.5 border border-admin-border rounded font-sans text-[11px] text-admin-text-mid hover:border-admin-primary hover:text-admin-primary transition-colors"
                >
                  + {service.label} ₹{service.price.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2 gap-3">
              <p className="font-sans text-[11px] text-admin-text-mid uppercase tracking-wider">
                Line Items
              </p>

              <AdminBtn variant="ghost" size="sm" onClick={addItem}>
                + Add Row
              </AdminBtn>
            </div>

            <div className="border border-admin-border rounded overflow-x-auto">
              <table className="w-full min-w-[680px]">
                <thead>
                  <tr className="bg-admin-bg">
                    <th className="px-3 py-2 text-left font-sans text-[10px] text-admin-text-light">
                      Description
                    </th>
                    <th className="px-3 py-2 text-center font-sans text-[10px] text-admin-text-light w-16">
                      Qty
                    </th>
                    <th className="px-3 py-2 text-right font-sans text-[10px] text-admin-text-light w-28">
                      Price ₹
                    </th>
                    <th className="px-3 py-2 text-right font-sans text-[10px] text-admin-text-light w-28">
                      Amount
                    </th>
                    <th className="w-8" />
                  </tr>
                </thead>

                <tbody className="divide-y divide-admin-border">
                  {form.items.map((item, index) => (
                    <tr key={`${item.description}-${index}`}>
                      <td className="px-3 py-2">
                        <input
                          value={item.description}
                          onChange={(event) =>
                            updateItem(index, 'description', event.target.value)
                          }
                          className="w-full bg-transparent font-sans text-[12px] text-admin-text focus:outline-none"
                          placeholder="Service description"
                        />
                      </td>

                      <td className="px-3 py-2 text-center">
                        <input
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(event) =>
                            updateItem(index, 'qty', event.target.value)
                          }
                          className="w-12 text-center bg-transparent font-sans text-[12px] text-admin-text focus:outline-none"
                        />
                      </td>

                      <td className="px-3 py-2 text-right">
                        <input
                          type="number"
                          min="0"
                          value={item.price}
                          onChange={(event) =>
                            updateItem(index, 'price', event.target.value)
                          }
                          className="w-24 text-right bg-transparent font-sans text-[12px] text-admin-text focus:outline-none"
                        />
                      </td>

                      <td className="px-3 py-2 text-right font-sans text-[12px] text-admin-text whitespace-nowrap">
                        ₹
                        {(
                          Number(item.qty || 0) * Number(item.price || 0)
                        ).toLocaleString('en-IN')}
                      </td>

                      <td className="px-2 py-2 text-center">
                        {form.items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItem(index)}
                            className="text-admin-text-light hover:text-admin-danger"
                            aria-label="Remove item"
                          >
                            ✕
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-admin-bg rounded p-4 space-y-2">
            {[
              { label: 'Subtotal', value: subtotal },
              { label: `GST (${form.gst_percent || 0}%)`, value: gst },
              { label: 'Additional charges', value: additional },
            ].map((row) => (
              <div
                key={row.label}
                className="flex justify-between gap-4 font-sans text-[12px] text-admin-text-mid"
              >
                <span>{row.label}</span>
                <span className="whitespace-nowrap">
                  ₹{row.value.toLocaleString('en-IN')}
                </span>
              </div>
            ))}

            <div className="flex justify-between gap-4 font-sans text-[14px] font-semibold text-admin-text border-t border-admin-border pt-2 mt-2">
              <span>Total</span>
              <span className="whitespace-nowrap">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AdminInput
              label="GST %"
              type="number"
              min="0"
              max="28"
              value={form.gst_percent}
              onChange={(event) =>
                setForm({ ...form, gst_percent: event.target.value })
              }
            />

            <AdminInput
              label="Additional Charges ₹"
              type="number"
              min="0"
              value={form.additional_charges}
              onChange={(event) =>
                setForm({ ...form, additional_charges: event.target.value })
              }
            />
          </div>

          <div>
            <label className="block font-sans text-[11px] text-admin-text-mid uppercase tracking-wider mb-1.5">
              Notes / Terms
            </label>

            <textarea
              value={form.notes}
              onChange={(event) =>
                setForm({ ...form, notes: event.target.value })
              }
              rows={3}
              placeholder="Payment terms, special instructions…"
              className="w-full border border-admin-border rounded px-3 py-2 font-sans text-[13px] text-admin-text bg-admin-surface focus:outline-none focus:border-admin-primary resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-3 sticky bottom-0 bg-admin-surface border-t border-admin-border pb-2">
            <AdminBtn
              variant="outline"
              className="flex-1"
              onClick={closeModal}
            >
              Cancel
            </AdminBtn>

            <AdminBtn
              variant="primary"
              className="flex-1"
              onClick={handleSave}
              disabled={saving}
            >
              {saving
                ? 'Saving…'
                : editId
                  ? 'Update Quotation'
                  : 'Create Quotation'}
            </AdminBtn>
          </div>
        </div>
      </Modal>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return '—'

  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}