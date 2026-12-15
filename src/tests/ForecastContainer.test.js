import React from 'react'
import {render, screen, fireEvent} from '@testing-library/react'
import ForecastContainer from '../containers/forecast/ForecastContainer'
import FetchWeatherData from '../utils/FetchWeatherData'
import {WeatherUnitContext} from '../context/WeatherUnitContext'
import {ThemeContext} from '../context/ThemeContext'

const renderForecast = async (props) => {
  render(
    <ThemeContext.Provider value={{theme: 'light', colorTheme: 'dark'}}>
      <WeatherUnitContext.Provider value={{weatherUnit: 'C'}}>
        <ForecastContainer cityName='Test City' {...props} />
      </WeatherUnitContext.Provider>
    </ThemeContext.Provider>
  )
}

describe('ForecastContainer (7 day forecast)', () => {
  test('renders the 7 day forecast and hourly timeframes without hitting the error boundary', async () => {
    const {weatherCurrent, weatherForecast} = await FetchWeatherData({}, true)
    await renderForecast({weatherCurrent, weatherForecast})

    // sample data starts Monday 09/26/2022 and has 8 daily entries
    // (two Mondays: 09/26 and 10/03; each day renders twice — mobile
    // stacked rows + tablet/desktop carousel, toggled by CSS)
    expect((await screen.findAllByText('Mon')).length).toBe(4)
    expect(screen.getAllByText('Tue')).toHaveLength(2)
    expect(screen.getAllByText('Sun')).toHaveLength(2)
    // hourly timeframes for the selected (current) day are rendered
    expect(screen.getAllByText(/7:00 PM/).length).toBeGreaterThan(0)
    expect(
      screen.queryByText('Something went wrong. Reload the page!')
    ).not.toBeInTheDocument()
  })

  test('selecting a day beyond the hourly range shows a fallback message, not the error boundary', async () => {
    const {weatherCurrent, weatherForecast} = await FetchWeatherData({}, true)
    await renderForecast({weatherCurrent, weatherForecast})

    // the sample hourly data only covers 09/26-09/28, so Sunday 10/02 has none
    fireEvent.click((await screen.findAllByText('Sun'))[0])

    expect(
      await screen.findAllByText('No hourly forecast available for 10/02/2022')
    ).not.toHaveLength(0)
    expect(
      screen.queryByText('Something went wrong. Reload the page!')
    ).not.toBeInTheDocument()
  })

  test('empty forecast data shows the empty-state message instead of crashing', async () => {
    await renderForecast({weatherCurrent: {}, weatherForecast: {}})

    expect(
      await screen.findByText('No forecast data available for this city!')
    ).toBeInTheDocument()
    expect(
      screen.queryByText('Something went wrong. Reload the page!')
    ).not.toBeInTheDocument()
  })

  test('entries without a weather array do not crash the forecast', async () => {
    const dt = 1664235687 // 09/26/2022 America/New_York
    const timezone = 'America/New_York'
    await renderForecast({
      weatherCurrent: {dt, timezone},
      weatherForecast: {
        days: {
          '09/26/2022': {
            dt,
            timezone,
            sunrise: dt - 21600,
            sunset: dt + 21600,
            temp: {min: 50, max: 70},
            // no weather array — must not throw "cannot destructure weather[0]"
          },
        },
        timeFrames: {
          '09/26/2022': [
            {dt, timezone, temp: 60, feels_like: 59},
          ],
        },
      },
    })

    expect((await screen.findAllByText('Mon')).length).toBeGreaterThan(0)
    expect(
      screen.queryByText('Something went wrong. Reload the page!')
    ).not.toBeInTheDocument()
  })
})
