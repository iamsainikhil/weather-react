import React, {useCallback, useEffect, useState} from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {FiChevronLeft, FiChevronRight} from 'react-icons/fi'
import DayComponent from './DayComponent'

/**
 * 7-day forecast carousel (Embla Carousel).
 *
 * Used on tablet/desktop (md+) only — mobile keeps the stacked row
 * list. The previous 8-column flex row had a ~97px min-content per
 * column, so it overflowed/cut off at intermediate widths
 * (e.g. 640–767px). As a snap carousel each day gets a fixed share
 * of the viewport (8 per view from md, fitting in one snap so no
 * arrows/dots are shown) and can never overflow.
 *
 * @param {Array} days [{key, data}] forecast days in order
 * @param {Number} selectedIndex index of the currently selected day
 * @param {Function} onSelectDay called with the day key when a day is clicked
 */
const DayCarousel = ({days, selectedIndex, onSelectDay}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
    loop: false,
    slidesToScroll: 3,
    breakpoints: {
      '(min-width: 768px)': {slidesToScroll: 8},
    },
  })
  const [selectedSnap, setSelectedSnap] = useState(0)
  const [snapCount, setSnapCount] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const updateState = useCallback(() => {
    if (!emblaApi) return
    setSelectedSnap(emblaApi.selectedScrollSnap())
    setSnapCount(emblaApi.scrollSnapList().length)
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', updateState).on('reInit', updateState)
    updateState()
    return () => {
      emblaApi.off('select', updateState).off('reInit', updateState)
    }
  }, [emblaApi, updateState])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback(
    (index) => emblaApi?.scrollTo(index),
    [emblaApi]
  )

  const arrowClass =
    'absolute top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/25 text-white hover:bg-black/45 transition-opacity'

  return (
    <div className='relative w-full'>
      <div className='overflow-hidden w-full touch-pan-y' ref={emblaRef}>
        <div className='flex'>
          {days.map(({key, data}, index) => (
            <div
              key={key}
              className='flex-none min-w-0 basis-1/3 md:basis-[12.5%]'>
              <DayComponent
                day={data}
                index={index}
                selectedIndex={selectedIndex}
                totalDays={days.length}
                selectedDay={() => onSelectDay(key)}
              />
            </div>
          ))}
        </div>
      </div>

      {canScrollPrev && (
        <button
          type='button'
          aria-label='Previous days'
          className={`${arrowClass} left-1`}
          onClick={scrollPrev}>
          <FiChevronLeft size={20} />
        </button>
      )}
      {canScrollNext && (
        <button
          type='button'
          aria-label='Next days'
          className={`${arrowClass} right-1`}
          onClick={scrollNext}>
          <FiChevronRight size={20} />
        </button>
      )}

      {snapCount > 1 && (
        <div className='flex justify-center pt-2'>
          {Array.from({length: snapCount}).map((_, index) => (
            <button
              type='button'
              key={index}
              aria-label={`Go to day page ${index + 1}`}
              aria-current={index === selectedSnap}
              onClick={() => scrollTo(index)}
              className={`mx-1 h-2.5 w-2.5 rounded-full bg-current transition-opacity ${
                index === selectedSnap ? 'opacity-100' : 'opacity-35'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default DayCarousel
