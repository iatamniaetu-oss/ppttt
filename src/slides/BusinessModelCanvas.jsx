import {
  ActivitySquare,
  Cable,
  Coins,
  Gem,
  Handshake,
  Network,
  Settings,
  WalletCards,
  UsersRound,
} from 'lucide-react'
import { getPageContent } from '../data/content'

const page = getPageContent('business-model-canvas')

const ICONS = {
  ActivitySquare,
  Cable,
  Coins,
  Gem,
  Handshake,
  Network,
  Settings,
  WalletCards,
  UsersRound,
}

function BoardCell({ accent = 'mint', area, icon, items, number, subtitle, title }) {
  const Icon = ICONS[icon]
  const isGold = accent === 'gold' || area === 'value'

  return (
    <section
      className={[
        'relative flex min-h-0 flex-col p-5 xl:p-6',
        area === 'value' ? 'bg-[linear-gradient(180deg,rgba(216,179,92,0.075),rgba(120,245,189,0.025))]' : '',
      ].join(' ')}
      dir="rtl"
      style={{ gridArea: area }}
    >
      {area === 'value' ? <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(216,179,92,0.42)]" /> : null}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className={`text-[1rem] font-semibold xl:text-[1.12rem] ${isGold ? 'text-safarii-gold' : 'text-safarii-ivory'}`}>
            ({number}) {title}
          </p>
          <p className="rtl-mix mt-1 text-xs text-safarii-smoke" dir="ltr">{subtitle}</p>
        </div>
        <Icon className={isGold ? 'text-safarii-gold' : 'text-safarii-mint/80'} size={20} strokeWidth={1.65} />
      </div>
      <ul className="space-y-3 pr-4 text-[1rem] leading-8 text-safarii-ivory/95">
        {items.slice(0, 3).map((item) => (
          <li className="list-disc marker:text-white/40" key={item}>
            <span className="rtl-mix">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function BusinessModelCanvas() {
  return (
    <div className="deck-slide">
      <div className="relative z-10 flex h-full min-h-0 flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="eyebrow-chip mb-3">
              {page.header.chipPrefix} <span className="mr-2 ltr-inline">{page.header.chipSuffix}</span>
            </p>
            <h1 className="text-[clamp(2rem,2.4vw,3.6rem)] font-semibold text-safarii-ivory">{page.header.title}</h1>
          </div>
          <p className="hidden max-w-sm text-left text-sm leading-6 text-safarii-smoke lg:block" dir="ltr">
            Business model as a single operating system.
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-[1.55rem] border border-white/12 bg-white/[0.026] shadow-[0_26px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl">
          <div
            className="relative grid h-full min-h-0 overflow-hidden"
            dir="ltr"
            style={{
              gridTemplateColumns: '1.12fr 1.05fr 1.28fr 1.05fr 1.12fr',
              gridTemplateRows: '1fr 1fr 0.72fr',
              gridTemplateAreas: `
                "partners activities value relationships segments"
                "partners resources  value channels      segments"
                "cost     cost       cost  revenue       revenue"
              `,
            }}
          >
            {page.cells.map((cell) => (
              <BoardCell key={cell.area} {...cell} />
            ))}

            <div className="pointer-events-none absolute inset-0 grid" dir="ltr" style={{ gridTemplateColumns: '1.12fr 1.05fr 1.28fr 1.05fr 1.12fr', gridTemplateRows: '1fr 1fr 0.72fr' }}>
              <div className="border-b border-r border-white/10" style={{ gridColumn: '1', gridRow: '1 / span 2' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '2', gridRow: '1' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '3', gridRow: '1 / span 2' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '4', gridRow: '1' }} />
              <div className="border-b border-white/10" style={{ gridColumn: '5', gridRow: '1 / span 2' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '2', gridRow: '2' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '4', gridRow: '2' }} />
              <div className="border-r border-white/10" style={{ gridColumn: '1 / span 3', gridRow: '3' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BusinessModelCanvas
