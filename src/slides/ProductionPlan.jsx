import { CheckCircle2, Layers3, Settings2, Users2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('production-plan')

const ICONS = {
  Layers3,
  Settings2,
  Users2,
}

function ProductionPlan() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.85fr_1.15fr] items-center">
        <div className="flex h-full flex-col justify-between">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <div className="grid grid-cols-3 gap-3">
            {page.organization.slice(0, 3).map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <GlassCard className="p-4" key={item.title} subtle>
                  <Icon className="mb-4 text-safarii-gold" size={22} strokeWidth={1.7} />
                  <p className="text-base font-semibold text-safarii-ivory">{item.title}</p>
                </GlassCard>
              )
            })}
          </div>
        </div>

        <div className="relative h-full rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-8">
          <div className="absolute right-12 top-12 bottom-12 w-px bg-gradient-to-b from-safarii-mint/70 via-white/18 to-safarii-gold/50" />
          <div className="flex h-full flex-col justify-between">
            {page.phases.map((phase, index) => (
              <div className="relative grid grid-cols-[5rem_1fr] items-center gap-8" key={phase}>
                <div className="font-mono text-[1.05rem] text-safarii-gold" dir="ltr">M{index + 1}</div>
                <div className="flex items-center gap-5">
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-safarii-mint/35 bg-safarii-night text-safarii-mint">
                    <CheckCircle2 size={20} strokeWidth={1.7} />
                  </div>
                  <p className="text-[clamp(1.15rem,1.2vw,1.55rem)] font-semibold text-safarii-ivory">{phase}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductionPlan
