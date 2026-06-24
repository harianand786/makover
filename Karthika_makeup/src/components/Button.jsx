import { cn } from '../utils/cn.js'

const base =
  'inline-flex items-center justify-center select-none whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-0'

const styles = {
  primary:
    'bg-plum text-rose-blush px-10 py-3.5 font-body font-medium text-[12px] tracking-[0.15em] uppercase hover:bg-deep-rose',
  secondary:
    'border border-dusty-rose text-plum px-10 py-3.5 font-body font-medium text-[12px] tracking-[0.15em] uppercase hover:bg-petal',
  gold:
    'bg-warm-gold text-plum px-12 py-4 font-body font-medium text-[12px] tracking-[0.2em] uppercase hover:bg-petal',
}

export function Button({
  children,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

