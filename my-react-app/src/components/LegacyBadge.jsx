import React, { Component } from 'react';

// ES6 class component
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { campus: "Magallanes, Makati City" };
  }

  render() {
    const { label = 'Legacy Badge' } = this.props;
    return (
      <span className="legacy-badge" title="Official Student Status">
        {label} • BSIT / Sophomore • Asia Pacific College ({this.state.campus})
      </span>
    );
  }
}

// Higher-Order Component (HOC)
export const withHighlight = (WrappedComponent) => {
  return class extends Component {
    render() {
      return (
        <div style={{ border: '2px solid gold', padding: '4px' }}>
          <WrappedComponent {...this.props} />
        </div>
      );
    }
  };
};

export default LegacyBadge;
