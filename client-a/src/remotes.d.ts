// Ambient module type so TypeScript knows about the remote.
declare module 'clientB/Widget' {
  import { ComponentType } from 'react';
  const Component: ComponentType<{ title?: string }>;
  export default Component;
}