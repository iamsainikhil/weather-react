// Tolerant localStorage helpers for string preferences (theme, unit).
//
// This app historically writes JSON-encoded values (JSON.stringify('light')
// -> '"light"') and reads them back with JSON.parse. That crashes with
// "Unexpected token 'l', \"light\" is not valid JSON" when the stored value
// is a raw string — which happens on localhost, where every dev server on
// port 3000 (this app via CRA/`vercel dev`, other local projects, ...) shares
// the same origin-scoped localStorage and other apps store `theme` raw.
//
// Reads therefore accept both the JSON-encoded and the raw form, validate
// against the allowed values, and never throw (also if localStorage itself
// is unavailable). Writes keep the JSON format existing builds expect.

const getStoredPreference = (key, allowedValues) => {
  let raw
  try {
    raw = localStorage.getItem(key)
  } catch (e) {
    return null
  }
  if (!raw) return null

  let value = raw
  try {
    const parsed = JSON.parse(raw)
    if (typeof parsed === 'string') value = parsed
  } catch (e) {
    // raw non-JSON value, e.g. theme=light written by another localhost app
    value = raw
  }

  return allowedValues.includes(value) ? value : null
}

const setStoredPreference = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    // storage unavailable (private mode, disabled cookies, ...): the
    // in-memory state still applies, just without persistence
  }
}

export {getStoredPreference, setStoredPreference}
