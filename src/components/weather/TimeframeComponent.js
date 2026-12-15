import React, {useContext} from 'react'
import {WeatherUnitContext} from '../../context/WeatherUnitContext'
import {fToC} from '../../utils/TemperatureConvert'
import getWeatherIcon from '../../utils/WeatherIcon'
import FormatTime from './../../utils/FormatTime'
import {PropTypes} from 'prop-types'
import WeatherIconComponent from './WeatherIconComponent'
import {ThemeContext} from '../../context/ThemeContext'
import AssetsSrcURL from '../../utils/AssetsSrcURL'

const TimeframeComponent = ({Timeframe}) => {
  const {weatherUnit} = useContext(WeatherUnitContext)
  const {colorTheme} = useContext(ThemeContext)
  const description = Timeframe?.weather?.[0]?.description || ''

  /**
   * type can be `temperature` or `apparentTemperature`
   * @param {String} type
   */
  const computedTempValue = (type) => {
    return weatherUnit === 'F'
      ? Math.round(Timeframe[`${type}`])
      : fToC(Timeframe[`${type}`])
  }

  // NOTE: full literal class names are required so Tailwind's JIT scanner
  // generates them — `text-${colorTheme}` alone made `text-dark` missing
  // from the CSS, leaving mobile hourly text near-invisible on light bg.
  const timeframeTextClass = colorTheme === 'dark' ? 'text-dark' : 'text-light'

  return (
    <div
      className={`border-none flex flex-col justify-start items-center px-3 mb-3 w-full font-light ${timeframeTextClass} md:text-light timeframe`}>
      <div>
        {getWeatherIcon(Timeframe).startsWith('wi') ? (
          <p className='text-5xl mt-4' title={description}>
            <WeatherIconComponent type={getWeatherIcon(Timeframe)} />
          </p>
        ) : (
          <img
            src={`${AssetsSrcURL}/weather/${getWeatherIcon(Timeframe)}.svg`}
            alt='icon'
            title={description}
            className='w-16 h-16 object-contain'
          />
        )}
      </div>
      <p className='text-base pb-1'>
        {computedTempValue('temp')}
        <sup>o</sup>
      </p>
      <p className='text-xs pb-1'>
        {computedTempValue('feels_like')}
        <sup>o</sup>
      </p>
      <p className='text-sm font-medium whitespace-nowrap'>
        {FormatTime(Timeframe.dt, Timeframe.timezone, 'h:mm A')}
      </p>
    </div>
  )
}

export default TimeframeComponent

TimeframeComponent.propTypes = {
  Timeframe: PropTypes.object,
}
