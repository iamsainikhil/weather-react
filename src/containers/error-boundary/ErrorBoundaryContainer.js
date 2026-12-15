import React, {Component} from 'react'
import ErrorComponent from '../../components/error/ErrorComponent'
import * as Sentry from '@sentry/browser'

export class ErrorBoundaryContainer extends Component {
  state = {
    hasError: false,
    eventId: null,
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return {hasError: true}
  }

  componentDidCatch(error, errorInfo) {
    // Sentry is only initialized in production (see LogRocketSetup), so
    // always log locally as well — otherwise crashes are silently
    // swallowed behind the generic fallback message while developing.
    console.error(error, errorInfo)
    Sentry.withScope((scope) => {
      scope.setExtras(errorInfo)
      const eventId = Sentry.captureException(error)
      this.setState({eventId})
    })
  }

  componentDidUpdate(prevProps) {
    // Allow the boundary to retry rendering when the data it guards
    // changes (e.g. a new forecast arrives), instead of being stuck on
    // the fallback until a full page reload.
    if (
      this.state.hasError &&
      this.props.resetKey !== undefined &&
      prevProps.resetKey !== this.props.resetKey
    ) {
      this.setState({hasError: false, eventId: null})
    }
  }

  render() {
    return (
      <div>
        {this.state.hasError ? (
          <div className='flex'>
            <div className='w-1/6'></div>
            <div className='flex-col w-2/3 justify-center text-center'>
              <ErrorComponent
                errorMessage={'Something went wrong. Reload the page!'}
              />
              <button
                className='font-semibold py-3 px-6 rounded-full capitalize text-sun'
                onClick={() =>
                  Sentry.showReportDialog({eventId: this.state.eventId})
                }>
                Report feedback
              </button>
            </div>
          </div>
        ) : (
          this.props.children
        )}
      </div>
    )
  }
}

export default ErrorBoundaryContainer
