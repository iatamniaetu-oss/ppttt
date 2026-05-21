import { AnimatePresence, motion } from 'framer-motion'
import { BusFront, CheckCircle2, LayoutDashboard, MapPinned, Phone, QrCode, Ticket, TrendingUp, Users } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import prototypeShotA from '../assets/prototype/prototype-shot-a.svg'
import prototypeShotB from '../assets/prototype/prototype-shot-b.svg'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('prototype')
const destinations = page.destinations

const baseMetrics = { bookings: 128, passengers: 312, revenue: 980 }
const bookedMetrics = { bookings: 129, passengers: 314, revenue: 1022 }

function AnimatedNumber({ value }) {
  const [displayValue, setDisplayValue] = useState(value)
  const previousValueRef = useRef(value)

  useEffect(() => {
    let frameId
    let start
    const initialValue = previousValueRef.current
    const delta = value - initialValue
    const duration = 700

    const tick = (timestamp) => {
      if (start === undefined) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setDisplayValue(Math.round(initialValue + delta * progress))
      if (progress < 1) frameId = window.requestAnimationFrame(tick)
      else previousValueRef.current = value
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [value])

  return <span>{displayValue}</span>
}

function Prototype() {
  const [selectedDestinationId, setSelectedDestinationId] = useState(destinations[1].id)
  const [selectedTripId, setSelectedTripId] = useState(destinations[1].trips[0].id)
  const [bookingPhase, setBookingPhase] = useState('selection')

  const selectedDestination = useMemo(
    () => destinations.find((destination) => destination.id === selectedDestinationId) ?? destinations[0],
    [selectedDestinationId],
  )
  const selectedTrip = useMemo(
    () => selectedDestination.trips.find((trip) => trip.id === selectedTripId) ?? selectedDestination.trips[0],
    [selectedDestination, selectedTripId],
  )

  const confirmed = bookingPhase === 'confirmed' || bookingPhase === 'ticket' || bookingPhase === 'dashboard'
  const ticketVisible = bookingPhase === 'ticket' || bookingPhase === 'dashboard'
  const dashboardReady = bookingPhase === 'dashboard'
  const currentStep = dashboardReady ? 5 : ticketVisible ? 4 : confirmed ? 3 : selectedTripId ? 2 : 1
  const metrics = dashboardReady ? bookedMetrics : baseMetrics

  useEffect(() => {
    if (bookingPhase !== 'confirmed') return undefined
    const ticketTimer = window.setTimeout(() => setBookingPhase('ticket'), 450)
    const dashboardTimer = window.setTimeout(() => setBookingPhase('dashboard'), 1050)
    return () => {
      window.clearTimeout(ticketTimer)
      window.clearTimeout(dashboardTimer)
    }
  }, [bookingPhase])

  const handleDestinationSelect = (destinationId) => {
    const nextDestination = destinations.find((destination) => destination.id === destinationId) ?? destinations[0]
    setSelectedDestinationId(nextDestination.id)
    setSelectedTripId(nextDestination.trips[0].id)
    setBookingPhase('selection')
  }

  const handleTripSelect = (tripId) => {
    setSelectedTripId(tripId)
    setBookingPhase('selection')
  }

  const handleConfirmBooking = () => setBookingPhase('confirmed')

  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.72fr_1.48fr] items-center">
        <div className="flex h-full flex-col justify-between">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <div className="grid grid-cols-2 gap-4">
            {[prototypeShotA, prototypeShotB].map((src, index) => (
              <div className="overflow-hidden rounded-[1.1rem] border border-white/10 bg-white/[0.03] p-2" key={src}>
                <img alt={page.screenshots.items[index].alt} className="h-36 w-full rounded-[0.85rem] object-cover xl:h-44" src={src} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid h-full grid-cols-[0.95fr_1.1fr_0.95fr] gap-4">
          <GlassCard className="flex h-full flex-col p-5 xl:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-safarii-ivory">{page.passengerApp.title}</p>
                <p className="mt-1 text-xs text-safarii-smoke">{page.passengerApp.stepTemplate.replace('{step}', String(currentStep))}</p>
              </div>
              <Phone className="text-safarii-mint" size={24} strokeWidth={1.6} />
            </div>
            <div className="space-y-3">
              {destinations.map((destination) => {
                const isActive = destination.id === selectedDestinationId
                return (
                  <button
                    className={[
                      'w-full rounded-[1rem] border px-4 py-3 text-right transition duration-200',
                      isActive ? 'border-safarii-mint/55 bg-safarii-mint/10' : 'border-white/10 bg-white/[0.025] hover:border-white/25',
                    ].join(' ')}
                    key={destination.id}
                    onClick={() => handleDestinationSelect(destination.id)}
                    type="button"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold text-safarii-ivory">{destination.city}</p>
                        <p className="mt-1 text-sm leading-6 text-safarii-smoke">{destination.subtitle}</p>
                      </div>
                      <MapPinned className={isActive ? 'text-safarii-mint' : 'text-safarii-smoke'} size={20} strokeWidth={1.7} />
                    </div>
                  </button>
                )
              })}
            </div>
          </GlassCard>

          <GlassCard className="flex h-full flex-col p-5 xl:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-safarii-ivory">{page.booking.title}</p>
                <p className="mt-1 text-sm text-safarii-smoke">{selectedDestination.city}</p>
              </div>
              <BusFront className="text-safarii-gold" size={26} strokeWidth={1.6} />
            </div>

            <AnimatePresence mode="wait">
              {!ticketVisible ? (
                <motion.div animate={{ opacity: 1, y: 0 }} className="flex h-full flex-col" exit={{ opacity: 0, y: -10 }} initial={{ opacity: 0, y: 10 }} key="flow">
                  <div className="space-y-3">
                    {selectedDestination.trips.map((trip) => {
                      const isSelected = trip.id === selectedTripId
                      return (
                        <button
                          className={[
                            'w-full rounded-[1rem] border p-4 text-right transition duration-200',
                            isSelected ? 'border-safarii-gold/50 bg-safarii-gold/10' : 'border-white/10 bg-white/[0.025] hover:border-white/25',
                          ].join(' ')}
                          key={trip.id}
                          onClick={() => handleTripSelect(trip.id)}
                          type="button"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="text-lg font-semibold text-safarii-ivory">{trip.name}</p>
                              <p className="mt-1 text-sm text-safarii-smoke">{trip.time}</p>
                            </div>
                            <p className="text-left text-lg font-semibold text-safarii-gold" dir="ltr">{trip.price}</p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <motion.button
                    className="mt-auto rounded-full bg-safarii-mint px-6 py-4 text-base font-semibold text-safarii-void"
                    onClick={handleConfirmBooking}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                  >
                    {confirmed ? page.booking.confirmButton.loading : page.booking.confirmButton.idle}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div animate={{ opacity: 1, scale: 1 }} className="flex h-full flex-col" initial={{ opacity: 0, scale: 0.97 }} key="ticket">
                  <div className="rounded-[1.4rem] border border-safarii-mint/25 bg-safarii-mint/[0.07] p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-safarii-mint">{page.ticket.eyebrow}</p>
                        <h2 className="mt-3 text-3xl font-semibold text-safarii-ivory">{selectedDestination.city}</h2>
                        <p className="mt-2 text-safarii-smoke">{selectedTrip.name}</p>
                      </div>
                      <Ticket className="text-safarii-gold" size={30} strokeWidth={1.6} />
                    </div>
                    <div className="mt-7 flex items-center justify-between rounded-2xl bg-white/[0.045] p-4">
                      <p className="font-mono text-lg text-safarii-ivory" dir="ltr">{page.ticket.passengerIdValue}</p>
                      <QrCode className="text-safarii-mint" size={42} strokeWidth={1.6} />
                    </div>
                  </div>
                  <p className="mt-auto rounded-full border border-white/10 px-4 py-3 text-center text-sm text-safarii-smoke">{page.ticket.syncedNote}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>

          <GlassCard className="flex h-full flex-col p-5 xl:p-6" subtle>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-safarii-ivory">{page.agency.title}</p>
                <p className="mt-1 text-xs text-safarii-smoke">{dashboardReady ? page.agency.state.synced : page.agency.state.pending}</p>
              </div>
              <LayoutDashboard className="text-safarii-gold" size={24} strokeWidth={1.6} />
            </div>

            <div className="space-y-4">
              {[
                [page.agency.metrics.bookingsLabel, metrics.bookings, Users],
                [page.agency.metrics.passengersLabel, metrics.passengers, Users],
                [page.agency.metrics.revenueLabel, metrics.revenue, TrendingUp],
              ].map(([label, value, Icon]) => (
                <div className="rounded-[1rem] border border-white/10 bg-white/[0.025] p-4" key={label}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm text-safarii-smoke">{label}</p>
                    <Icon className="text-safarii-mint" size={18} strokeWidth={1.7} />
                  </div>
                  <p className="text-4xl font-semibold text-safarii-ivory">
                    <AnimatedNumber value={value} />
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
              <CheckCircle2 className={dashboardReady ? 'text-safarii-mint' : 'text-safarii-smoke'} size={22} strokeWidth={1.7} />
              <p className="text-sm leading-6 text-safarii-smoke">
                {dashboardReady ? page.agency.impact.noteSynced : page.agency.impact.notePending}
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default Prototype
