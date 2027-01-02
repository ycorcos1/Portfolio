import React from "react";
import { Link } from "react-router-dom";

export default class RouteBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    if (this.props.fallback) return this.props.fallback;
    return (
      <section className="wrap page" role="alert">
        <h1>This page couldn’t load.</h1>
        <div className="actions">
          <button className="action primary" type="button" onClick={() => window.location.reload()}>
            Reload page
          </button>
          <Link className="action" to="/">
            Go home
          </Link>
        </div>
      </section>
    );
  }
}
