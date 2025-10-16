import React, { Suspense } from 'react';



export default function App() {
  const [active, setActive] = React.useState(true);

  if (active) {
    // React.lazy() + Suspense
    const RemoteWidget = React.lazy(() => import('clientB/Widget'));
    // Note: you can also use @loadable/component or other libraries instead of React.lazy()
    
    return (
      <div style={{ padding: 16 }}>
        <h1>Client A – Host</h1>
        <p>This app lazy-loads</p>
        <Suspense fallback={<div>Loading widget…</div>}>
          <RemoteWidget />
        </Suspense>
      </div>
    );
  }
  return (
   <></>
  );
}

