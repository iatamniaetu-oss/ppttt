import { motion } from 'framer-motion'
import { content } from '../data/content'

function ProgressRail({ activeIndex, navVisible, onSelect, slides }) {
  const gotoTemplate = content.ui.progressRail.gotoAriaLabelTemplate
  const formatGoto = (title) => gotoTemplate.replace('{title}', title)

  return (
    <motion.aside
      animate={{
        opacity: navVisible ? 1 : 0,
        x: navVisible ? 0 : 10,
      }}
      className="pointer-events-none absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex"
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex

        return (
          <button
            aria-label={formatGoto(slide.title)}
            className={[
              'pointer-events-auto group relative h-2.5 w-2.5 rounded-full transition duration-200',
              isActive ? 'bg-safarii-mint' : 'bg-white/24 hover:bg-white/55',
            ].join(' ')}
            key={slide.id}
            onClick={() => onSelect(index)}
            type="button"
          >
            <span className="pointer-events-none absolute right-5 top-1/2 min-w-max -translate-y-1/2 rounded-full border border-white/10 bg-safarii-void/80 px-2.5 py-1 text-xs text-safarii-ivory opacity-0 backdrop-blur transition group-hover:opacity-100">
              {String(index + 1).padStart(2, '0')} · {slide.title}
            </span>
          </button>
        )
      })}
    </motion.aside>
  )
}

export default ProgressRail
