import { BarChart3, Building2, Users2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('market')

const ICONS = {
  BarChart3,
  Building2,
  Users2,
}

function Market() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-rows-[auto_1fr]">
        <div className="flex items-end justify-between gap-10">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <p className="hidden max-w-md border-r border-white/12 pr-6 text-[1.08rem] leading-8 text-safarii-smoke lg:block">
            {page.quickRead.text}
          </p>
        </div>

        <div className="grid min-h-0 grid-cols-[1.15fr_0.85fr_1fr] gap-5">
          {page.blocks.map((block, index) => {
            const Icon = ICONS[block.icon]
            const featured = index === 0
            return (
              <GlassCard
                className={[
                  'flex flex-col justify-between p-7 xl:p-9',
                  featured ? 'bg-white/[0.07]' : '',
                ].join(' ')}
                key={block.title}
                subtle={!featured}
              >
                <Icon className={featured ? 'text-safarii-mint' : 'text-safarii-gold'} size={30} strokeWidth={1.55} />
                <div>
                  <p className="text-sm font-semibold text-safarii-mint/85">0{index + 1}</p>
                  <h2 className="mt-3 text-[clamp(1.8rem,2.1vw,3.2rem)] font-semibold leading-tight text-safarii-ivory">{block.title}</h2>
                  <p className="mt-5 text-[1.05rem] leading-8 text-safarii-smoke">{block.text}</p>
                </div>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Market
