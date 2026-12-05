import { useEffect } from 'react';

/**
 * Higher Order Component: wraps any component and logs its
 * lifecycle (mount / update / unmount) to the console.
 *
 *   const LoggedCard = withLogger(ProjectCard);
 */
export default function withLogger(WrappedComponent) {
  const name = WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLogger(props) {
    // Mount + unmount
    useEffect(() => {
      console.log(`[withLogger] <${name}> mounted`);
      return () => console.log(`[withLogger] <${name}> unmounted`);
    }, []);

    // Every time props change
    useEffect(() => {
      console.log(`[withLogger] <${name}> props:`, props);
    });

    return <WrappedComponent {...props} />;
  }

  WithLogger.displayName = `withLogger(${name})`;
  return WithLogger;
}

