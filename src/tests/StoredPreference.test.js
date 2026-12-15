import React, {useContext} from 'react'
import {render, screen} from '@testing-library/react'
import {ThemeContext, ThemeContextProvider} from '../context/ThemeContext'
import {
  WeatherUnitContext,
  WeatherUnitContextProvider,
} from '../context/WeatherUnitContext'
import {
  getStoredPreference,
  setStoredPreference,
} from '../utils/StoredPreference'

describe('getStoredPreference', () => {
  beforeEach(() => localStorage.clear())

  test('reads the JSON-encoded format this app writes', () => {
    localStorage.setItem('theme', JSON.stringify('light'))
    expect(getStoredPreference('theme', ['light', 'dark'])).toBe('light')
  })

  test('reads a raw (non-JSON) value written by another app on localhost:3000', () => {
    localStorage.setItem('theme', 'light')
    expect(getStoredPreference('theme', ['light', 'dark'])).toBe('light')
  })

  test('returns null for missing, invalid, or disallowed values', () => {
    expect(getStoredPreference('theme', ['light', 'dark'])).toBeNull()
    localStorage.setItem('theme', 'banana')
    expect(getStoredPreference('theme', ['light', 'dark'])).toBeNull()
    localStorage.setItem('theme', JSON.stringify('banana'))
    expect(getStoredPreference('theme', ['light', 'dark'])).toBeNull()
  })

  test('setStoredPreference writes the JSON format readers expect', () => {
    setStoredPreference('theme', 'dark')
    expect(localStorage.getItem('theme')).toBe(JSON.stringify('dark'))
  })
})

describe('providers with a polluted localStorage', () => {
  beforeEach(() => localStorage.clear())

  test('ThemeContextProvider does not crash on raw theme=light', async () => {
    // e.g. left by another app served from localhost:3000
    localStorage.setItem('theme', 'light')
    const Probe = () => {
      const {theme} = useContext(ThemeContext)
      return <div>{theme || 'unset'}</div>
    }
    render(
      <ThemeContextProvider>
        <Probe />
      </ThemeContextProvider>
    )
    expect(await screen.findByText('light')).toBeInTheDocument()
  })

  test('WeatherUnitContextProvider does not crash on raw/garbage unit', async () => {
    localStorage.setItem('unit', 'F')
    const Probe = () => {
      const {weatherUnit} = useContext(WeatherUnitContext)
      return <div>{weatherUnit}</div>
    }
    render(
      <WeatherUnitContextProvider>
        <Probe />
      </WeatherUnitContextProvider>
    )
    expect(await screen.findByText('F')).toBeInTheDocument()
  })
})
