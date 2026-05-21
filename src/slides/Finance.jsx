import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('finance')

function Finance() {
  const [primary, ...rest] = page.metrics

  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.9fr_1.1fr] items-center">
        <div className="flex h-full flex-col justify-between">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <p className="max-w-3xl border-r border-safarii-gold/50 pr-6 text-[1.15rem] leading-9 text-safarii-smoke">{page.logicCard.text}</p>
        </div>

        <div className="grid h-full grid-rows-[1.2fr_0.8fr] gap-5">
          <GlassCard className="flex flex-col justify-between p-9 xl:p-12">
            <p className="text-sm font-semibold text-safarii-mint">{primary.label}</p>
            <div>
              <p className="text-[clamp(5rem,8vw,9rem)] font-semibold leading-none text-safarii-ivory">{primary.value}</p>
              <p className="mt-5 max-w-2xl text-[1.2rem] leading-9 text-safarii-smoke">{primary.note}</p>
            </div>
          </GlassCard>

          <div className="grid grid-cols-3 gap-4">
            {rest.slice(0, 3).map((metric) => (
              <GlassCard className="flex flex-col justify-between p-6" key={metric.label} subtle>
                <p className="text-sm font-semibold text-safarii-gold">{metric.label}</p>
                <div>
                  <p className="text-4xl font-semibold text-safarii-ivory">{metric.value}</p>
                  <p className="mt-4 text-[0.95rem] leading-7 text-safarii-smoke">{metric.note}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Finance
