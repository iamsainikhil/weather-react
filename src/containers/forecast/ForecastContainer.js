import React, {useState, useEffect, Fragment} from 'react'
import {isEmpty, isUndefined} from 'lodash-es'
import DayCarousel from '../../components/weather/DayCarousel'
import DayComponent from '../../components/weather/DayComponent'
import HourlyCarousel from '../../components/weather/HourlyCarousel'
import LoaderComponent from '../../components/loader/LoaderComponent'
import ErrorComponent from './../../components/error/ErrorComponent'
import ErrorBoundaryContainer from '../error-boundary/ErrorBoundaryContainer'
import FormatTime from './../../utils/FormatTime'
import {PropTypes} from 'prop-types'

const ForecastContainer = ({cityName, weatherCurrent = {}, weatherForecast = {}}) => {
  const [selectedDay, setSelectedDay] = useState('')
  const [selectedDayIndex, setSelectedDayIndex] = useState(0)
  const {dt, timezone} = weatherCurrent || {}

  const days = weatherForecast?.days || {}
  const timeFrames = weatherForecast?.timeFrames || {}
  const selectedTimeFrames = timeFrames[selectedDay]

  // find the index of selectedDay in days object
  const selectedDayIndexHandler = (day) => {
    const index = Object.keys(days).indexOf(day)
    setSelectedDayIndex(index !== -1 ? index : 0)
  }

  // set the selectedDay to the current day by fetching current city date from weatherCurrent timestamp
  const updateSelectedDay = async () => {
    if (!isUndefined(dt) && !isEmpty(days)) {
      const today = FormatTime(dt, timezone, 'MM/DD/YYYY')
      // check if today key exist in days, otherwise fall back to the first forecast day
      const initialDay = days[today] ? today : Object.keys(days)[0]
      setSelectedDay(initialDay)
      selectedDayIndexHandler(initialDay)
    }
  }

  /**
   * day is a date '02/28/2020'
   * @param {String} day
   */
  const daySelectHandler = (day) => {
    setSelectedDay(day)
    selectedDayIndexHandler(day)
  }

  useEffect(() => {
    updateSelectedDay()
    // eslint-disable-next-line
  }, [weatherForecast])

  return (
    <ErrorBoundaryContainer resetKey={`${selectedDay}:${Object.keys(days).join(',')}`}>
      <Fragment>
        {!isEmpty(days) && !isEmpty(selectedDay) ? (
          <Fragment>
            {/* mobile — carousel breakpoint aligned with the card layout
                breakpoint (md): mixing sm here laid the 8-up tablet
                carousel + row day list out below md, where 8 day columns
                overflowed the card (640–767px) */}
            <div className='md:hidden pb-3'>
              {selectedTimeFrames ? (
                <HourlyCarousel
                  timeframes={selectedTimeFrames}
                  slidesToShow={3}
                  dayKey={selectedDay}
                />
              ) : (
                // fixed height matches HourlyCarousel (9rem viewport +
                // 22px reserved dots row) so selecting a day without
                // hourly data does not collapse/shift the card
                <div className='flex items-center justify-center w-full min-h-[10.375rem]'>
                  <div className='w-full max-w-md'>
                    <ErrorComponent
                      errorMessage={`No hourly forecast available for ${selectedDay}`}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* tablet and above devices */}
            <div className='hidden md:block md:pb-3'>
              {selectedTimeFrames ? (
                <HourlyCarousel
                  timeframes={selectedTimeFrames}
                  slidesToShow={8}
                  dayKey={selectedDay}
                />
              ) : (
                <div className='flex items-center justify-center w-full min-h-[10.375rem]'>
                  <div className='w-full max-w-md'>
                    <ErrorComponent
                      errorMessage={`No hourly forecast available for ${selectedDay}`}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* day — stacked rows on mobile (unchanged), carousel from
                md up so the strip snap-scrolls instead of overflowing/
                cutting off at intermediate widths */}
            <div className='mt-2 md:mt-1 mb-0 w-full rounded'>
              <div className='md:hidden flex flex-col'>
                {Object.keys(days).map((day, index) => (
                  <DayComponent
                    key={day}
                    layout='row'
                    day={days[day]}
                    index={index}
                    selectedIndex={selectedDayIndex}
                    totalDays={Object.keys(days).length}
                    selectedDay={() => daySelectHandler(day)}
                  />
                ))}
              </div>
              <div className='hidden md:block'>
                <DayCarousel
                  days={Object.keys(days).map((day) => ({
                    key: day,
                    data: days[day],
                  }))}
                  selectedIndex={selectedDayIndex}
                  onSelectDay={daySelectHandler}
                />
              </div>
            </div>
          </Fragment>
        ) : (
          <div className='mb-3'>
            {isEmpty(days) ? (
              <ErrorComponent
                errorMessage={'No forecast data available for this city!'}
                showCloseBtn={false}
              />
            ) : (
              <LoaderComponent
                loaderText={`Fetching 7 days weather forecast for ${cityName}`}
              />
            )}
          </div>
        )}
      </Fragment>
    </ErrorBoundaryContainer>
  )
}

export default ForecastContainer

ForecastContainer.propTypes = {
  cityName: PropTypes.string,
  weatherCurrent: PropTypes.object,
  weatherForecast: PropTypes.object,
}
