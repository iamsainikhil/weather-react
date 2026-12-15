import React, {useState, useEffect} from 'react'
import moment from 'moment-timezone'
import {Event} from '../utils/ReactAnalytics'
import {
  getStoredPreference,
  setStoredPreference,
} from '../utils/StoredPreference'

const ThemeContext = React.createContext({
  theme: 'light',
  toggleTheme: () => {}
})

// track theme toggles to GA
const emitGA = theme => {
  Event({
    category: 'Theme',
    action: 'Toggle Theme',
    label: theme
  })
}

const ThemeContextProvider = ({children}) => {
  const [theme, setTheme] = useState('')
  const colorTheme = theme === 'light' ? 'dark' : 'light'

  const toggleTheme = () => {
    const selectedTheme = theme === 'light' ? 'dark' : 'light'
    emitGA(selectedTheme)
    setTheme(selectedTheme)
    saveThemePreference(selectedTheme)
  }

  const saveThemePreference = theme => {
    setStoredPreference('theme', theme)
  }

  const daynightChecker = () => {
    const hour = moment().format('H')
    if (hour >= 6 && hour < 18) {
      setTheme('light')
      saveThemePreference('light')
    } else {
      setTheme('dark')
      saveThemePreference('dark')
    }
  }

  useEffect(() => {
    // set theme based on the time on initial application load and
    // when there is no (valid) theme preference in the localStorage.
    // getStoredPreference tolerates raw non-JSON values left on
    // localhost:3000 by other dev apps, which used to crash here with
    // "Unexpected token 'l', \"light\" is not valid JSON" and blank the page.
    const storedTheme = getStoredPreference('theme', ['light', 'dark'])
    if (!storedTheme) {
      daynightChecker()
    } else {
      setTheme(storedTheme)
      saveThemePreference(storedTheme) // normalize raw values to JSON
    }
    // eslint-disable-next-line
  }, [])

  return (
    <ThemeContext.Provider value={{theme, colorTheme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}

export {ThemeContext, ThemeContextProvider}
