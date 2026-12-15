import React, {useCallback, useEffect, useState} from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {FiChevronLeft, FiChevronRight} from 'react-icons/fi'
import TimeframeComponent from './TimeframeComponent'

/**
 * Hourly forecast carousel (Embla Carousel).
 *
 * Replaces nuka-carousel, whose v8 rewrite dropped the
 * slidesToShow/slidesToScroll model this UI was built on — patching
 * around that with flex-basis/grow made it stop behaving like a
 * carousel. Embla is headless: snap paging by a full view, drag/swipe,
 * arrows and dots are wired up here, slide width is set by flex-basis.
 *
 * @param {Array} timeframes hourly entries for the selected day
 * @param {Number} slidesToShow visible slides per view (3 mobile, 8 tablet+)
 * @param {String} dayKey selected day — resets the carousel to the first snap
 */
const HourlyCarousel = ({timeframes, slidesToShow, dayKey}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
    loop: false,
    slidesToScroll: slidesToShow,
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

  // a different day means a different slide set — start from its first hour
  useEffect(() => {
    if (emblaApi) emblaApi.scrollTo(0, true)
  }, [emblaApi, dayKey])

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
      {/* min-h pins the viewport height (tallest timeframe stack) so
          switching days — whose icons may be taller/shorter — or the
          error fallback replacing the carousel cannot shift layout */}
      <div
        className='overflow-hidden w-full touch-pan-y min-h-[9rem]'
        ref={emblaRef}>
        <div className='flex'>
          {timeframes.map((Timeframe, index) => (
            <div
              key={`${dayKey}-${index}`}
              className='flex-none min-w-0'
              style={{flexBasis: `${100 / slidesToShow}%`}}>
              <TimeframeComponent Timeframe={Timeframe} />
            </div>
          ))}
        </div>
      </div>

      {canScrollPrev && (
        <button
          type='button'
          aria-label='Previous hours'
          className={`${arrowClass} left-1`}
          onClick={scrollPrev}>
          <FiChevronLeft size={20} />
        </button>
      )}
      {canScrollNext && (
        <button
          type='button'
          aria-label='Next hours'
          className={`${arrowClass} right-1`}
          onClick={scrollNext}>
          <FiChevronRight size={20} />
        </button>
      )}

      {/* dots row is always rendered at a fixed height (reserved space
          when there is a single snap, or before Embla initializes) so
          dots appearing/disappearing never shifts the day strip below */}
      <div className='flex justify-center items-start pt-3 h-[22px]'>
        {snapCount > 1 &&
          Array.from({length: snapCount}).map((_, index) => (
            <button
              type='button'
              key={index}
              aria-label={`Go to hour page ${index + 1}`}
              aria-current={index === selectedSnap}
              onClick={() => scrollTo(index)}
              className={`mx-1 h-2.5 w-2.5 rounded-full bg-current transition-opacity ${
                index === selectedSnap ? 'opacity-100' : 'opacity-35'
              }`}
            />
          ))}
      </div>
    </div>
  )
}

export default HourlyCarousel
