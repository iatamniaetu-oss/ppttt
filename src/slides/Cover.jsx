import { motion } from 'framer-motion'
import {
  Award,
  BarChart3,
  Boxes,
  CircleDollarSign,
  GraduationCap,
  Lightbulb,
  MapPinned,
  Presentation,
  Route,
  Users2,
} from 'lucide-react'
import logoMark from '../assets/logo/LOGO.png'
import logoName from '../assets/logo/LOGO NAME.png'
import GlassCard from '../components/GlassCard'
import { getPageContent } from '../data/content'

const page = getPageContent('cover')

const agendaItems = [
  { number: '01', title: 'العنوان والهوية', icon: Presentation },
  { number: '02', title: 'المشكلة والحل', icon: MapPinned },
  { number: '03', title: 'الجوانب الابتكارية', icon: Lightbulb },
  { number: '04', title: 'تحليل السوق والمنافسة', icon: BarChart3 },
  { number: '05', title: 'خطة الإنتاج والتنظيم', icon: Boxes },
  { number: '06', title: 'التكاليف والإيرادات', icon: CircleDollarSign },
  { number: '07', title: 'نموذج الأعمال التجاري BMC', icon: Route },
  { number: '08', title: 'النموذج الأولي Prototype', icon: Boxes },
  { number: '09', title: 'الشهادات والأنشطة', icon: Award },
]

function Cover() {
  return (
    <div className="deck-slide !px-5 !py-5 xl:!px-7 xl:!py-6">
      <div className="relative z-10 grid h-full grid-cols-[0.78fr_1.02fr_0.92fr] gap-5 xl:gap-7">
        <div className="relative min-h-0 overflow-hidden rounded-[1.7rem] border border-white/10 bg-[radial-gradient(circle_at_42%_22%,rgba(120,245,189,0.18),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))] p-6">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] opacity-25" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-center gap-4">
              <img alt="Safarii logo" className="h-20 w-20 object-contain" src={logoMark} />
              <img alt="Safarii name" className="h-16 max-w-[13rem] object-contain" src={logoName} />
            </div>

            <div className="relative h-[62%]">
              <svg className="absolute inset-0 h-full w-full" fill="none" viewBox="0 0 420 520">
                <motion.path
                  animate={{ pathLength: [0.08, 1, 1] }}
                  d="M72 420C88 318 132 282 190 246C258 204 260 134 346 88"
                  initial={{ pathLength: 0 }}
                  stroke="rgba(120,245,189,0.8)"
                  strokeLinecap="round"
                  strokeWidth="5"
                  transition={{ duration: 2.8, ease: 'easeInOut' }}
                />
                <path
                  d="M72 420C88 318 132 282 190 246C258 204 260 134 346 88"
                  stroke="rgba(216,179,92,0.22)"
                  strokeLinecap="round"
                  strokeWidth="22"
                />
              </svg>

              {[
                ['right-8 top-12', 'طلب'],
                ['left-14 top-1/2', 'عرض'],
                ['right-16 bottom-12', 'حجز'],
              ].map(([position, label]) => (
                <div className={`absolute ${position}`} key={label}>
                  <div className="h-3 w-3 rounded-full bg-safarii-mint shadow-[0_0_20px_rgba(120,245,189,0.7)]" />
                  <p className="mt-2 text-xs text-safarii-smoke">{label}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[1.2rem] border border-white/10 bg-black/16 p-4 backdrop-blur">
              <p className="text-sm text-safarii-smoke">{page.cards.projectTitleLabel}</p>
              <p className="mt-2 text-[1.04rem] font-semibold leading-7 text-safarii-ivory">{page.cards.projectTitle}</p>
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-col justify-between">
          <div>
            <p className="eyebrow-chip mb-5">{page.sectionTitle.eyebrow}</p>
            <h1 className="max-w-[54rem] text-balance text-[clamp(3.2rem,5.4vw,7rem)] font-semibold leading-[0.98] text-safarii-ivory">
              {page.sectionTitle.title}
            </h1>
            <p className="mt-6 max-w-3xl text-[clamp(1.08rem,1vw,1.45rem)] leading-[1.75] text-safarii-smoke">
              {page.sectionTitle.kicker}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="p-4 xl:p-5" subtle>
              <div className="mb-3 flex items-center gap-3">
                <Users2 className="text-safarii-gold" size={18} strokeWidth={1.7} />
                <p className="text-sm font-semibold text-safarii-gold">{page.cards.teamLabel}</p>
              </div>
              <p className="text-[0.95rem] leading-7 text-safarii-ivory">{page.cards.teamMembers.join('، ')}</p>
            </GlassCard>

            <GlassCard className="p-4 xl:p-5" subtle>
              <div className="mb-3 flex items-center gap-3">
                <GraduationCap className="text-safarii-mint" size={18} strokeWidth={1.7} />
                <p className="text-sm font-semibold text-safarii-mint">{page.cards.supervisorsLabel}</p>
              </div>
              {page.cards.supervisors.map((line) => (
                <p className="text-[0.98rem] leading-7 text-safarii-ivory" key={line}>
                  {line}
                </p>
              ))}
            </GlassCard>
          </div>
        </div>

        <div className="min-h-0 rounded-[1.7rem] border border-white/10 bg-white/[0.035] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl">
          <div className="mb-5 flex items-center justify-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-l from-safarii-mint/70 to-transparent" />
            <h2 className="text-[clamp(1.6rem,2vw,2.45rem)] font-semibold text-safarii-ivory">محتوى العرض</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-safarii-mint/70 to-transparent" />
          </div>

          <div className="grid h-[calc(100%-4.5rem)] min-h-0 grid-rows-9 gap-2.5">
            {agendaItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  className="grid min-h-0 grid-cols-[2.7rem_1fr_3.1rem] items-center gap-3 rounded-[1rem] border border-white/9 bg-white/[0.028] px-3"
                  key={item.number}
                >
                  <Icon className="text-safarii-smoke" size={22} strokeWidth={1.7} />
                  <p className="truncate text-[1rem] font-semibold text-safarii-ivory xl:text-[1.08rem]">{item.title}</p>
                  <div className="flex h-9 w-11 items-center justify-center rounded-full border border-safarii-mint/25 bg-safarii-mint/10 font-mono text-sm font-semibold text-safarii-mint">
                    {item.number}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cover
