import { CalendarCheck, Route, Sparkles } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('solution')

const ICONS = {
  CalendarCheck,
  Route,
  Sparkles,
}

function Solution() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-rows-[auto_1fr]">
        <div className="flex items-end justify-between gap-10">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <p className="hidden max-w-sm border-r border-safarii-mint/40 pr-6 text-[1.15rem] leading-9 text-safarii-smoke lg:block">{page.mechanismCard.text}</p>
        </div>

        <div className="grid min-h-0 grid-cols-3 gap-5">
          {page.steps.map((step, index) => {
            const Icon = ICONS[step.icon]
            return (
              <GlassCard className="flex flex-col justify-between p-7 xl:p-9" key={step.title} subtle={index !== 1}>
                <div className="flex items-center justify-between">
                  <Icon className={index === 1 ? 'text-safarii-mint' : 'text-safarii-gold'} size={30} strokeWidth={1.6} />
                  <span className="font-mono text-sm text-safarii-smoke" dir="ltr">0{index + 1}</span>
                </div>
                <div>
                  <h2 className="text-[clamp(2rem,2.3vw,3.6rem)] font-semibold leading-tight text-safarii-ivory">{step.title}</h2>
                  <p className="mt-5 text-[1.1rem] leading-9 text-safarii-smoke">{step.text}</p>
                </div>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Solution
