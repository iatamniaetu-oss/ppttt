import { ArrowUpLeft, Check } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('closing')

function Closing() {
  return (
    <div className="deck-slide">
      <div className="relative z-10 grid h-full place-items-center text-center">
        <div className="flex max-w-6xl flex-col items-center">
          <SectionTitle
            align={page.sectionTitle.align}
            eyebrow={page.sectionTitle.eyebrow}
            kicker={page.sectionTitle.kicker}
            title={page.sectionTitle.title}
          />
          <GlassCard className="mt-10 flex items-center gap-5 rounded-full px-9 py-5" subtle>
            <Check className="text-safarii-mint" size={24} strokeWidth={1.7} />
            <p className="text-2xl font-semibold text-safarii-ivory">{page.thanksText}</p>
            <ArrowUpLeft className="text-safarii-gold" size={24} strokeWidth={1.7} />
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default Closing
