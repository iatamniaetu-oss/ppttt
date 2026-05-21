import { motion } from 'framer-motion'

function TopNav({ currentIndex, navVisible, progress, section, slideCount, title }) {
  return (
    <motion.header
      animate={{
        opacity: navVisible ? 1 : 0,
        y: navVisible ? 0 : -10,
      }}
      className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-12 items-center px-5 lg:px-8"
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      <div className="flex w-full items-center gap-4 border-b border-white/10 pb-3 text-[0.78rem] text-safarii-smoke backdrop-blur-sm">
        <p className="font-mono text-safarii-mint" dir="ltr">
          {String(currentIndex + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
        </p>
        <div className="h-px flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-safarii-mint/80 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="hidden max-w-[28rem] truncate text-right text-safarii-ivory/82 lg:block">{title}</p>
        <p className="hidden text-right text-safarii-smoke/70 xl:block">{section}</p>
      </div>
    </motion.header>
  )
}

export default TopNav
