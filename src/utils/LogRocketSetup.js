import LogRocket from 'logrocket'
import * as Sentry from '@sentry/browser'

const logRocketSetup = () => {
  if (process.env.NODE_ENV !== 'production') return

  // initiate SENTRY
  const SENTRY_DSN = process.env.REACT_APP_SENTRY_DSN
  Sentry.init({dsn: `${SENTRY_DSN}`})

  // initiate LogRocket
  // NOTE: logrocket-react is intentionally not used — its ReactDOM hooking
  // fails on React 19 ("caught an error while hooking into React") and
  // spams the console. Core LogRocket session recording still works.
  const LOGROCKET_PROJECT_ID = process.env.REACT_APP_LOGROCKET_PROJECT_ID
  LogRocket.init(`${LOGROCKET_PROJECT_ID}`)

  // setup LogRocket and Sentry
  LogRocket.getSessionURL((sessionURL) => {
    Sentry.withScope((scope) => {
      scope.setExtra('sessionURL', sessionURL)
    })
  })
}

export default logRocketSetup
