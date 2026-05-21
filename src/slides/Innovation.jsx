import { BrainCircuit, Languages, Link2, ShieldCheck } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('innovation')

const ICONS = {
  BrainCircuit,
  Languages,
  Link2,
  ShieldCheck,
}

function Innovation() {
  const lead = page.pillars[0]
  const LeadIcon = ICONS[lead.icon]

  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.9fr_1.1fr] items-center">
        <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />

        <div className="grid h-full grid-rows-[1.15fr_0.85fr] gap-6">
          <GlassCard className="flex flex-col justify-between p-8 xl:p-10">
            <LeadIcon className="text-safarii-mint" size={36} strokeWidth={1.5} />
            <div>
              <p className="text-sm font-semibold text-safarii-mint">{page.summary.title}</p>
              <h2 className="mt-4 text-[clamp(2.1rem,2.8vw,4.3rem)] font-semibold leading-tight text-safarii-ivory">{lead.title}</h2>
              <p className="mt-5 max-w-2xl text-[1.18rem] leading-9 text-safarii-smoke">{lead.text}</p>
            </div>
          </GlassCard>

          <div className="grid grid-cols-3 gap-4">
            {page.pillars.slice(1, 4).map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <GlassCard className="p-5" key={item.title} subtle>
                  <Icon className="mb-5 text-safarii-gold" size={24} strokeWidth={1.65} />
                  <h3 className="text-xl font-semibold text-safarii-ivory">{item.title}</h3>
                  <p className="mt-3 text-[0.98rem] leading-7 text-safarii-smoke">{item.text}</p>
                </GlassCard>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Innovation
