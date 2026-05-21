function SectionTitle({ align = 'right', eyebrow, kicker, title }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-right'

  return (
    <div className={`flex max-w-5xl flex-col ${alignment}`}>
      {eyebrow ? <p className="eyebrow-chip mb-4">{eyebrow}</p> : null}
      <h1 className="text-balance text-[clamp(2.5rem,4.2vw+0.8rem,6.4rem)] font-semibold leading-[1.04] text-safarii-ivory">
        {title}
      </h1>
      {kicker ? (
        <p className="mt-5 max-w-4xl text-[clamp(1.08rem,1.05vw+0.78rem,1.7rem)] leading-[1.75] text-safarii-smoke">
          {kicker}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
