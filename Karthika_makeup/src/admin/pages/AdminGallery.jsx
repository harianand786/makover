/**
 * Gallery Management Page
 * – Drag & drop image upload (react-dropzone)
 * – Category filter
 * – Delete images
 * – Full preview modal
 * – Lazy loaded thumbnails
 */
import { useCallback, useEffect, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryService } from '../services/galleryService'
import { EmptyState, Modal, AdminBtn, PageHeader, AdminSelect } from '../components/AdminUI'

const CATEGORIES = ['All', 'Bridal', 'Engagement', 'Party', 'Editorial', 'HD', 'Hair']

export default function AdminGallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [category, setCategory] = useState('All')
  const [preview, setPreview] = useState(null)
  const [editItem, setEditItem] = useState(null)
  const [editCategory, setEditCategory] = useState('')

  // ── Fetch images ─────────────────────────────────────────────
  const fetchImages = useCallback(async () => {
    setLoading(true)
    try {
      const params = category !== 'All' ? { category } : {}
      const { data } = await galleryService.getAll(params)
      setImages(data.data || [])
    } catch {
      toast.error('Failed to load gallery')
    } finally {
      setLoading(false)
    }
  }, [category])

  useEffect(() => { fetchImages() }, [fetchImages])

  // ── Dropzone upload ──────────────────────────────────────────
  const onDrop = useCallback(async (accepted) => {
    if (!accepted.length) return
    setUploading(true)
    try {
      for (const file of accepted) {
        const fd = new FormData()
        fd.append('image', file)
        fd.append('category', category === 'All' ? 'Bridal' : category)
        await galleryService.upload(fd)
      }
      toast.success(`${accepted.length} image(s) uploaded`)
      fetchImages()
    } catch {
      toast.error('Upload failed — check file size / format')
    } finally {
      setUploading(false)
    }
  }, [fetchImages, category])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxSize: 8 * 1024 * 1024, // 8MB
    multiple: true,
  })

  // ── Delete ───────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!confirm('Delete this image?')) return
    try {
      await galleryService.delete(id)
      toast.success('Image deleted')
      fetchImages()
    } catch {
      toast.error('Delete failed')
    }
  }

  // ── Edit category ────────────────────────────────────────────
  const openEdit = (img) => { setEditItem(img); setEditCategory(img.category || 'Bridal') }
  const saveEdit = async () => {
    try {
      await galleryService.update(editItem.id, { category: editCategory })
      toast.success('Category updated')
      setEditItem(null)
      fetchImages()
    } catch {
      toast.error('Update failed')
    }
  }

  return (
    <div>
      <PageHeader title="Gallery" subtitle="Upload and manage portfolio images" />

      {/* ── Drop zone ────────────────────────────────────── */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors mb-6 ${
          isDragActive ? 'border-admin-primary bg-admin-primary/5' : 'border-admin-border hover:border-admin-accent bg-admin-surface'
        }`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <svg className="animate-spin text-admin-primary" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            <p className="font-sans text-[13px] text-admin-text-light">Uploading…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <svg className={`${isDragActive ? 'text-admin-primary' : 'text-admin-border'}`} width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
            </svg>
            <p className="font-sans text-[13px] text-admin-text">
              {isDragActive ? 'Drop images here' : 'Drag & drop images, or click to browse'}
            </p>
            <p className="font-sans text-[11px] text-admin-text-light">JPG, PNG, WebP · Max 8MB each · Multiple files supported</p>
          </div>
        )}
      </div>

      {/* ── Category filter ──────────────────────────────── */}
      <div className="flex gap-2 flex-wrap mb-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded font-sans text-[11px] font-medium transition-colors ${
              category === cat
                ? 'bg-admin-primary text-white'
                : 'bg-admin-surface border border-admin-border text-admin-text-mid hover:border-admin-primary hover:text-admin-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Image grid ───────────────────────────────────── */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square bg-admin-border rounded animate-pulse" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <EmptyState message="No images in this category" />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          <AnimatePresence>
            {images.map((img) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.18 }}
                className="relative group aspect-square overflow-hidden rounded border border-admin-border bg-admin-bg"
              >
                <img
                  src={img.url}
                  alt={img.alt || 'Gallery image'}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Overlay controls */}
                <div className="absolute inset-0 bg-admin-text/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreview(img)}
                    title="Preview"
                    className="w-8 h-8 bg-white/90 rounded flex items-center justify-center text-admin-text hover:bg-white transition-colors"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(img)}
                    title="Edit category"
                    className="w-8 h-8 bg-white/90 rounded flex items-center justify-center text-admin-text hover:bg-white transition-colors"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(img.id)}
                    title="Delete"
                    className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2" />
                    </svg>
                  </button>
                </div>
                {/* Category tag */}
                <div className="absolute bottom-0 left-0 right-0 bg-admin-text/70 px-2 py-1">
                  <span className="font-sans text-[9px] text-white/80">{img.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* ── Full preview modal ────────────────────────────── */}
      <Modal open={!!preview} onClose={() => setPreview(null)} title="Image Preview" size="xl">
        {preview && (
          <img
            src={preview.url}
            alt={preview.alt || 'Preview'}
            className="w-full max-h-[70vh] object-contain rounded"
          />
        )}
      </Modal>

      {/* ── Edit category modal ───────────────────────────── */}
      <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Edit Category" size="sm">
        <div className="space-y-4">
          <select
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            className="w-full border border-admin-border rounded px-3 py-2 font-sans text-[13px] text-admin-text bg-admin-bg focus:outline-none focus:border-admin-primary"
          >
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <AdminBtn variant="outline" size="md" className="flex-1" onClick={() => setEditItem(null)}>Cancel</AdminBtn>
            <AdminBtn variant="primary" size="md" className="flex-1" onClick={saveEdit}>Save</AdminBtn>
          </div>
        </div>
      </Modal>
    </div>
  )
}
