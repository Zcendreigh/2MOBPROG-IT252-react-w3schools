import { Component } from 'react';

const VISITS_KEY = 'portfolio-visits';

/**
 * Class component example: state, lifecycle methods, and cleanup.
 * Shows a visit counter and a live clock.
 */
export default class LegacyBadge extends Component {
  state = {
    visits: 0,
    time: new Date(),
  };

  timerId = null;

  componentDidMount() {
    let visits = 1;
    try {
      visits = Number(localStorage.getItem(VISITS_KEY) || 0) + 1;
      localStorage.setItem(VISITS_KEY, String(visits));
    } catch {
      /* storage might be unavailable */
    }

    this.setState({ visits });
    this.timerId = setInterval(() => this.setState({ time: new Date() }), 1000);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.label !== this.props.label) {
      console.log('[LegacyBadge] label changed to', this.props.label);
    }
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
  }

  render() {
    const { label = 'Available for work' } = this.props;
    const { visits, time } = this.state;

    return (
      <span className="badge">
        <span className="badge__dot" aria-hidden="true" />
        <strong>{label}</strong>
        <span>· visit #{visits}</span>
        <span>· {time.toLocaleTimeString()}</span>
      </span>
    );
  }
}

