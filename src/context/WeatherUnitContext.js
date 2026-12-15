import React, {useState, useEffect} from 'react'
import {
  getStoredPreference,
  setStoredPreference,
} from '../utils/StoredPreference'
const WeatherUnitContext = React.createContext({
  weatherUnit: 'C'
})

const WeatherUnitContextProvider = ({children}) => {
  const [weatherUnit, setWeatherUnit] = useState('C')

  /**
   * @param {String} unit (F | C)
   * @param {String} type (selectUnit | toggle)
   */
  const updateWeatherUnit = unit => {
    setWeatherUnit(unit)
    setStoredPreference('unit', unit)
  }

  useEffect(() => {
    // store preferred temperature unit in localStorage; tolerate raw
    // non-JSON values (see StoredPreference) instead of crashing on parse
    const storedUnit = getStoredPreference('unit', ['F', 'C'])
    if (!storedUnit) {
      setStoredPreference('unit', 'C')
    } else {
      setWeatherUnit(storedUnit)
      setStoredPreference('unit', storedUnit) // normalize raw values to JSON
    }
    // eslint-disable-next-line
  }, [])

  return (
    <WeatherUnitContext.Provider value={{weatherUnit, updateWeatherUnit}}>
      {children}
    </WeatherUnitContext.Provider>
  )
}

export {WeatherUnitContext, WeatherUnitContextProvider}
