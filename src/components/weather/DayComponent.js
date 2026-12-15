import React, {useContext} from 'react'
import {WeatherUnitContext} from '../../context/WeatherUnitContext'
import {ThemeContext} from '../../context/ThemeContext'
import {fToC} from '../../utils/TemperatureConvert'
import getWeatherIcon from '../../utils/WeatherIcon'
import FormatTime from './../../utils/FormatTime'
import {PropTypes} from 'prop-types'
import WeatherIconComponent from './WeatherIconComponent'
import AssetsSrcURL from '../../utils/AssetsSrcURL'

// One forecast day, in two layouts:
// - 'row' (mobile): a full-width horizontal row, used in the stacked
//   7-day list below md, with proportional segments (name 1/6, icon
//   1/6, temps 1/4, sunrise+sunset 5/12) so it fits ~320px.
// - 'column' (tablet/desktop, default): a vertical card used as a
//   slide in DayCarousel, where the fixed slide width (1/8 of the
//   viewport) means it can never overflow its column.
const DayComponent = (props) => {
  const {day, index, selectedIndex, totalDays, layout = 'column'} = props
  const description = day?.weather?.[0]?.description || ''
  const {weatherUnit} = useContext(WeatherUnitContext)
  const {theme} = useContext(ThemeContext)

  /**
   * type can be 'High' or 'Low'
   * @param {String} type
   */
  const computedTempValue = (type) => {
    const temp = day?.temp?.[type]
    return weatherUnit === 'F' ? Math.round(temp) : fToC(temp)
  }

  // emit event to forecastContainer
  const selectedDay = () => {
    props.selectedDay({day})
  }

  // Selected-day highlight radius, matched to the weather card edges:
  // the strip sits flush with the card's bottom (square corners — the
  // card is rounded-t only) and, on desktop, the first/last slides sit
  // flush with the card's sides. A uniform 10px radius left notches
  // showing the background at those edges. Rows span the full card
  // width, so their highlight is a square band (no radius).
  const activeDayStyle = () => {
    if (index !== selectedIndex) return null
    const r = 10
    let tl = r
    let tr = r
    let br = 0
    let bl = 0
    if (layout === 'row') {
      tl = 0
      tr = 0
    } else {
      if (index === 0) tl = 0
      if (totalDays && index === totalDays - 1) tr = 0
    }
    return {
      backdropFilter: 'blur(1px)',
      WebkitBackdropFilter: 'blur(1px)',
      background:
        theme === 'dark' ? '#292929' : 'rgba(200, 220, 255, 0.5)',
      borderRadius: `${tl}px ${tr}px ${br}px ${bl}px`,
    }
  }

  const icon = getWeatherIcon(day).startsWith('wi') ? (
    <p className='my-1 mx-auto text-3xl' title={description}>
      <WeatherIconComponent type={getWeatherIcon(day)} />
    </p>
  ) : (
    <img
      src={`${AssetsSrcURL}/weather/${getWeatherIcon(day)}.svg`}
      alt='icon'
      title={description}
      className='mx-auto w-12 h-12 md:w-16 md:h-16 object-contain'
    />
  )

  const temps = (
    <div className='flex flex-none flex-row justify-center items-center font-light whitespace-nowrap'>
      <p className='mx-1 text-xs md:text-sm whitespace-nowrap'>
        {computedTempValue('max')}
        <sup>o</sup>
      </p>
      <p className='mx-1 text-xs md:text-sm whitespace-nowrap'>
        {computedTempValue('min')}
        <sup>o</sup>
      </p>
    </div>
  )

  const sunriseSunset = (pairClass) => (
    <>
      <div className={pairClass}>
        <p className='text-lg lg:text-2xl text-sun mr-1' title='sunrise'>
          <WeatherIconComponent type='sunrise' />
        </p>
        <p>{FormatTime(day.sunrise, day.timezone, 'h:mm')}</p>
      </div>
      <div className={pairClass}>
        <p className='text-lg lg:text-2xl text-sun mr-1' title='sunset'>
          <WeatherIconComponent type='sunset' />
        </p>
        <p>{FormatTime(day.sunset, day.timezone, 'HH:mm')}</p>
      </div>
    </>
  )

  if (layout === 'row') {
    // Original mobile row: proportional segments (name 1/6, icon 1/6,
    // temps 1/4, sunrise+sunset 5/12) evenly distributed with
    // justify-around. min-w-0 + compact pairs keep it fitting ~320px
    // (the pre-restyle row overflowed there) without the uneven
    // justify-between/flex-1 spacing that pushed sunset to the edge.
    return (
      <div
        className='items-center text-center cursor-pointer min-w-0'
        style={activeDayStyle()}
        onClick={selectedDay}>
        <div className='flex flex-row justify-around items-center px-2'>
          <p className='flex w-1/6 min-w-0 text-base font-semibold'>
            {FormatTime(day.dt, day.timezone, 'ddd')}
          </p>
          <div className='flex w-1/6 min-w-0 justify-center'>
            {getWeatherIcon(day).startsWith('wi') ? (
              <p className='my-1 mx-auto text-3xl' title={description}>
                <WeatherIconComponent type={getWeatherIcon(day)} />
              </p>
            ) : (
              <img
                src={`${AssetsSrcURL}/weather/${getWeatherIcon(day)}.svg`}
                alt='icon'
                title={description}
                className='mx-auto w-12 h-12 object-contain'
              />
            )}
          </div>
          <div className='flex flex-row justify-center items-center font-light w-1/4 min-w-0 mt-1 whitespace-nowrap'>
            <p className='mx-1 text-xs whitespace-nowrap'>
              {computedTempValue('max')}
              <sup>o</sup>
            </p>
            <p className='mx-1 text-xs whitespace-nowrap'>
              {computedTempValue('min')}
              <sup>o</sup>
            </p>
          </div>
          <div className='flex flex-row justify-around w-5/12 min-w-0 font-light mt-1'>
            {sunriseSunset(
              'flex flex-row justify-center items-center text-xs whitespace-nowrap'
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className='items-center text-center cursor-pointer min-w-0 px-1 pt-1'
      style={activeDayStyle()}
      onClick={selectedDay}>
      <div className='flex flex-col flex-wrap items-center justify-center'>
        <p className='flex w-full justify-center text-base font-semibold'>
          {FormatTime(day.dt, day.timezone, 'ddd')}
        </p>
        <div className='flex w-full justify-center'>{icon}</div>
        <div className='w-full'>{temps}</div>
        <div className='flex flex-col justify-center w-full font-light'>
          {sunriseSunset(
            'flex flex-row justify-center items-center my-1 text-xs md:text-sm whitespace-nowrap'
          )}
        </div>
      </div>
    </div>
  )
}

export default DayComponent

DayComponent.propTypes = {
  day: PropTypes.object,
  selectedDay: PropTypes.func,
  index: PropTypes.number,
  selectedIndex: PropTypes.number,
  totalDays: PropTypes.number,
  layout: PropTypes.string,
}
