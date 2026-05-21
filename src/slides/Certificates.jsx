import certificate1 from '../assets/certificates/certificate-1.jpg'
import certificate2 from '../assets/certificates/certificate-2.jpg'
import certificate3 from '../assets/certificates/certificate-3.jpg'
import certificate4 from '../assets/certificates/certificate-4.jpg'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('certificates')
const certificateSources = [certificate1, certificate2, certificate3, certificate4]
const certificates = certificateSources.map((src, index) => ({ src, ...page.items[index] }))

function Certificates() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-rows-[auto_1fr]">
        <div className="flex items-end justify-between gap-10">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <p className="hidden max-w-sm border-r border-white/10 pr-6 text-[1rem] leading-8 text-safarii-smoke lg:block">{page.noteCard.text}</p>
        </div>

        <div className="grid min-h-0 grid-cols-4 gap-5">
          {certificates.map((item) => (
            <GlassCard className="flex min-h-0 flex-col p-4 xl:p-5" key={item.title} subtle>
              <div className="min-h-0 flex-1 overflow-hidden rounded-[1rem] border border-white/10 bg-white">
                <img alt={item.alt} className="h-full w-full object-contain" src={item.src} />
              </div>
              <h2 className="mt-5 text-[1.05rem] font-semibold text-safarii-ivory">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-safarii-smoke">{item.caption}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Certificates
