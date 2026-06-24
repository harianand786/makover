/* ──────────────────────────────────────────────────────────────
   Reusable Admin UI Components
────────────────────────────────────────────────────────────── */

import { motion, AnimatePresence } from 'framer-motion'

/* ── Stat Card ─────────────────────────────────────────────── */

export function StatCard({
  label,
  value,
  icon,
  color = 'admin-primary',
  delta,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="
        bg-admin-surface
        rounded-2xl
        border
        border-admin-border
        p-5
        shadow-admin-sm
        hover:shadow-admin-md
        transition-shadow
        duration-200
      "
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-sans text-[11px] uppercase tracking-wider text-admin-text-light">
            {label}
          </p>

          <p className="font-serif text-[32px] leading-none mt-1 text-admin-text">
            {value ?? '—'}
          </p>

          {delta !== undefined && (
            <p
              className={`
                mt-1.5
                text-[11px]
                font-sans
                ${delta >= 0
                  ? 'text-admin-success'
                  : 'text-admin-danger'
                }
              `}
            >
              {delta >= 0 ? '↑' : '↓'} {Math.abs(delta)}% this month
            </p>
          )}
        </div>

        {icon && (
          <div
            className={`
              w-10
              h-10
              rounded-xl
              flex
              items-center
              justify-center
              bg-${color}/10
              text-${color}
            `}
          >
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ── Badge ─────────────────────────────────────────────────── */

const BADGE_STYLES = {
  new: 'bg-blue-50 text-blue-700 border-blue-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
  completed: 'bg-purple-50 text-purple-700 border-purple-200',
  draft: 'bg-gray-50 text-gray-600 border-gray-200',
  sent: 'bg-sky-50 text-sky-700 border-sky-200',
  paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export function Badge({ status }) {
  const style =
    BADGE_STYLES[status?.toLowerCase()] ||
    'bg-gray-50 text-gray-600 border-gray-200'

  return (
    <span
      className={`
        inline-flex
        items-center
        px-2
        py-0.5
        rounded-full
        border
        text-[10px]
        font-medium
        capitalize
        ${style}
      `}
    >
      {status}
    </span>
  )
}

/* ── Empty State ───────────────────────────────────────────── */

export function EmptyState({
  message = 'No records found',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div
        className="
          w-12
          h-12
          rounded-full
          bg-admin-bg
          flex
          items-center
          justify-center
          mb-4
          text-admin-border
        "
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      </div>

      <p className="text-[13px] font-sans text-admin-text-light">
        {message}
      </p>

      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

/* ── Skeleton Rows ─────────────────────────────────────────── */

export function SkeletonRow({ cols = 5 }) {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3 rounded bg-admin-border w-3/4" />
        </td>
      ))}
    </tr>
  )
}

export function SkeletonRows({
  count = 6,
  cols = 5,
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonRow key={i} cols={cols} />
      ))}
    </>
  )
}

/* ── Modal ─────────────────────────────────────────────────── */

export function Modal({
  open,
  onClose,
  title,
  children,
  size = 'md',
}) {
  const widthMap = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-3xl',
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* ── Overlay ──────────────────────────────────────── */}
          {/*
           * WHY: This is a separate motion.div purely for the
           * backdrop fade. Keeping it separate from the dialog
           * lets each element own its own animation lifecycle.
           */}
          <motion.div
            key="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px]"
          />

          {/* ── Centering Wrapper ─────────────────────────────── */}
          {/*
           * WHY: This is the key architectural fix.
           *
           * The old pattern used:
           *   fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
           * directly on the motion.div.
           *
           * The bug: Framer Motion owns the `transform` CSS property
           * to run its scale/y animations. When it writes its own
           * transform string, it OVERWRITES Tailwind's
           * translateX(-50%) translateY(-50%), so the modal loses
           * its centering correction and appears bottom-right shifted.
           *
           * The fix: A plain (non-animated) wrapper div handles all
           * positioning and centering via flexbox. The motion.div
           * inside is responsible ONLY for the animation transforms.
           * The two systems never touch the same CSS property.
           *
           * This is the exact approach used by Linear, Notion,
           * and Stripe — no translate utilities on animated elements.
           */}
          <div
            key="modal-wrapper"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <motion.div
              key="modal-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{
                duration: 0.22,
                ease: [0.16, 1, 0.3, 1], // Custom spring-like easing
              }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              onClick={(e) => e.stopPropagation()} // Prevent wrapper click from closing
              className={`
                relative
                w-full
                ${widthMap[size]}
                max-h-[90vh]
                bg-admin-surface
                rounded-2xl
                border
                border-admin-border
                shadow-2xl
                flex
                flex-col
                overflow-hidden
              `}
            >
            {/* Header */}

            <div
              className="
                flex
                items-center
                justify-between
                px-6
                py-4
                border-b
                border-admin-border
              "
            >
              <h2
                id="modal-title"
                className="
                  font-serif
                  text-[22px]
                  text-admin-text
                "
              >
                {title}
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="
                  p-2
                  rounded-lg
                  text-admin-text-light
                  hover:text-admin-text
                  hover:bg-admin-bg
                  transition-colors
                "
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}

            <div className="flex-1 overflow-y-auto p-6">
              {children}
            </div>
          </motion.div>
        </div>
      </>
      )}
    </AnimatePresence>
  )
}

/* ── Admin Button ──────────────────────────────────────────── */

export function AdminBtn({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base = `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-xl
    font-medium
    transition-all
    duration-150
    disabled:opacity-50
    disabled:cursor-not-allowed
  `

  const variants = {
    primary:
      'bg-admin-primary text-white hover:bg-admin-primary-hover',

    outline:
      'border border-admin-border text-admin-text-mid hover:border-admin-primary hover:text-admin-primary',

    danger:
      'bg-admin-danger text-white hover:opacity-90',

    ghost:
      'text-admin-text-mid hover:bg-admin-bg',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-[11px]',
    md: 'px-4 py-2 text-[12px]',
    lg: 'px-5 py-2.5 text-[13px]',
  }

  return (
    <button
      className={`
        ${base}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

/* ── Page Header ───────────────────────────────────────────── */

export function PageHeader({
  title,
  subtitle,
  actions,
}) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="font-serif text-[30px] text-admin-text">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-1 text-[13px] text-admin-text-light">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  )
}

/* ── Input ─────────────────────────────────────────────────── */

export function AdminInput({
  label,
  error,
  className = '',
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label
          className="
            block
            mb-1.5
            text-[11px]
            uppercase
            tracking-wider
            font-medium
            text-admin-text-mid
          "
        >
          {label}
        </label>
      )}

      <input
        className="
          w-full
          rounded-xl
          border
          border-admin-border
          bg-admin-surface
          px-3
          py-2
          text-[13px]
          text-admin-text
          placeholder:text-admin-text-light
          focus:outline-none
          focus:border-admin-primary
          focus:ring-1
          focus:ring-admin-primary/20
          transition-colors
        "
        {...props}
      />

      {error && (
        <p className="mt-1 text-[11px] text-admin-danger">
          {error}
        </p>
      )}
    </div>
  )
}

/* ── Select ────────────────────────────────────────────────── */

export function AdminSelect({
  label,
  error,
  children,
  className = '',
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label
          className="
            block
            mb-1.5
            text-[11px]
            uppercase
            tracking-wider
            font-medium
            text-admin-text-mid
          "
        >
          {label}
        </label>
      )}

      <select
        className="
          w-full
          rounded-xl
          border
          border-admin-border
          bg-admin-surface
          px-3
          py-2
          text-[13px]
          text-admin-text
          focus:outline-none
          focus:border-admin-primary
          transition-colors
        "
        {...props}
      >
        {children}
      </select>

      {error && (
        <p className="mt-1 text-[11px] text-admin-danger">
          {error}
        </p>
      )}
    </div>
  )
}