import { AlertTriangle, CheckCircle2, Clock3, Search, ShieldCheck } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('problem-solution')

const ICONS = {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Search,
  ShieldCheck,
}

function Problem() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[1.05fr_0.95fr] items-center">
        <div className="flex h-full flex-col justify-center">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <p className="mt-10 max-w-4xl border-r-2 border-safarii-gold/70 pr-6 text-[clamp(1.25rem,1.25vw,1.8rem)] leading-[1.8] text-safarii-ivory">
            {page.coreMessage.text}
          </p>
        </div>

        <GlassCard className="p-7 xl:p-9">
          <div className="grid h-full grid-cols-2 gap-7">
            <div className="flex flex-col justify-between">
              <p className="text-sm font-semibold text-safarii-gold">{page.columns.problemTitle}</p>
              <div className="mt-8 space-y-7">
                {page.problems.slice(0, 3).map((item) => {
                  const Icon = ICONS[item.icon]
                  return (
                    <div key={item.title}>
                      <Icon className="mb-3 text-safarii-gold" size={24} strokeWidth={1.65} />
                      <h2 className="text-2xl font-semibold text-safarii-ivory">{item.title}</h2>
                      <p className="mt-3 text-[1rem] leading-8 text-safarii-smoke">{item.text}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between border-r border-white/10 pr-7">
              <p className="text-sm font-semibold text-safarii-mint">{page.columns.solutionTitle}</p>
              <div className="mt-8 space-y-7">
                {page.solutions.slice(0, 3).map((item) => {
                  const Icon = ICONS[item.icon]
                  return (
                    <div key={item.title}>
                      <Icon className="mb-3 text-safarii-mint" size={24} strokeWidth={1.65} />
                      <h2 className="text-2xl font-semibold text-safarii-ivory">{item.title}</h2>
                      <p className="mt-3 text-[1rem] leading-8 text-safarii-smoke">{item.text}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

export default Problem
