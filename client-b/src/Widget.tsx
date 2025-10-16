import React from 'react';

export default function Widget({ title = 'Hello from Client B' }: { title?: string }) {
  return (
    <div style={{ padding: 12, border: '1px solid #ccc', borderRadius: 8 }}>
      <strong>{title}</strong>
      <div style={{ fontSize: 12, marginTop: 6, opacity: 0.7 }}>
        (This component is exposed via Module Federation as <code>clientB/Widget</code>.)
      </div>
    </div>
  );
}