function GlassCard({ children, className = '', subtle = false }) {
  return (
    <div
      className={[
        'relative overflow-hidden rounded-[1.15rem] border backdrop-blur-xl',
        subtle
          ? 'border-white/8 bg-white/[0.032] shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]'
          : 'border-white/10 bg-white/[0.052] shadow-[0_22px_70px_rgba(0,0,0,0.2)]',
        className,
      ].join(' ')}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/12" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default GlassCard
