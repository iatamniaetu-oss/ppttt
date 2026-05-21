import GlassCard from './GlassCard'

function MetricCard({ label, value, note }) {
  return (
    <GlassCard className="flex min-h-[13rem] flex-col justify-between p-6 text-right xl:min-h-[16rem] xl:p-8">
      <p className="text-sm font-semibold text-safarii-mint/85">{label}</p>
      <div>
        <p className="text-[clamp(2.6rem,4vw,5rem)] font-semibold leading-none text-safarii-ivory">{value}</p>
        {note ? <p className="mt-5 text-[1rem] leading-8 text-safarii-smoke xl:text-[1.12rem] xl:leading-9">{note}</p> : null}
      </div>
    </GlassCard>
  )
}

export default MetricCard
