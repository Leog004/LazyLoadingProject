import React from 'react'
import { createRoot } from 'react-dom/client'
import Widget from './Widget'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div style={{padding: 16}}>
      <h2>Client B – Remote</h2>
      <p>This app exposes <code>./Widget</code> for others to import.</p>
      <Widget title="Widget rendered inside Client B for reference" />
    </div>
  </React.StrictMode>
)