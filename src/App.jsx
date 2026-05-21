import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import TopNav from './components/TopNav'
import ProgressRail from './components/ProgressRail'
import { slides } from './data/slides'
import './App.css'

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 34 : -34,
    scale: 0.992,
    filter: 'blur(8px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -26 : 26,
    scale: 0.996,
    filter: 'blur(6px)',
  }),
}

function App() {
  const [[activeIndex, direction], setSlide] = useState([0, 0])
  const [navVisible, setNavVisible] = useState(true)
  const activeSlide = slides[activeIndex]
  const SlideComponent = activeSlide.component

  const goToSlide = useCallback((nextIndex) => {
    setSlide(([currentIndex]) => {
      const clampedIndex = Math.min(Math.max(nextIndex, 0), slides.length - 1)
      if (clampedIndex === currentIndex) {
        return [currentIndex, 0]
      }

      return [clampedIndex, clampedIndex > currentIndex ? 1 : -1]
    })
  }, [])

  const goNext = useCallback(() => {
    setSlide(([currentIndex]) => [Math.min(currentIndex + 1, slides.length - 1), 1])
  }, [])

  const goPrevious = useCallback(() => {
    setSlide(([currentIndex]) => [Math.max(currentIndex - 1, 0), -1])
  }, [])

  const resetPresentation = useCallback(() => {
    setSlide(([currentIndex]) => [0, currentIndex === 0 ? 0 : -1])
  }, [])

  const toggleNavigationUi = useCallback(() => {
    setNavVisible((visible) => !visible)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.()
      return
    }

    await document.exitFullscreen?.()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        goNext()
      }

      if (event.key === 'ArrowLeft') {
        goPrevious()
      }

      if (event.key === 'h' || event.key === 'H') {
        toggleNavigationUi()
      }

      if (event.key === 'r' || event.key === 'R') {
        resetPresentation()
      }

      if (event.key === 'f' || event.key === 'F') {
        void toggleFullscreen()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrevious, resetPresentation, toggleFullscreen, toggleNavigationUi])

  const progress = useMemo(
    () => Math.round(((activeIndex + 1) / slides.length) * 100),
    [activeIndex],
  )

  return (
    <div className="presentation-frame cinematic-shell relative h-screen w-screen overflow-hidden" dir="rtl">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_16%,rgba(120,245,189,0.13),transparent_28%),radial-gradient(circle_at_84%_10%,rgba(216,179,92,0.08),transparent_24%),linear-gradient(135deg,#020604_0%,#06130e_48%,#020604_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/55 to-transparent" />

      <TopNav
        currentIndex={activeIndex}
        navVisible={navVisible}
        progress={progress}
        section={activeSlide.section}
        slideCount={slides.length}
        title={activeSlide.title}
      />

      <main
        className={[
          'presentation-main relative z-10 flex h-full items-center',
          navVisible ? 'presentation-main--framed' : 'presentation-main--immersive',
        ].join(' ')}
      >
        <div
          className={[
            'presentation-stage mx-auto',
            navVisible ? 'presentation-stage--framed' : 'presentation-stage--immersive',
          ].join(' ')}
        >
          <AnimatePresence custom={direction} initial={false} mode="wait">
            <motion.section
              key={activeSlide.id}
              animate="center"
              className="h-full"
              custom={direction}
              exit="exit"
              initial="enter"
              transition={{
                duration: 0.46,
                ease: [0.22, 1, 0.36, 1],
              }}
              variants={slideVariants}
            >
              <SlideComponent />
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      <ProgressRail
        activeIndex={activeIndex}
        navVisible={navVisible}
        onSelect={goToSlide}
        slides={slides}
      />
    </div>
  )
}

export default App
