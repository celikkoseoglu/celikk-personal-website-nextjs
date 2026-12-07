import { useSyncExternalStore } from "react";
import type { ReactNode } from "react";

interface NoSSRProps {
  children?: ReactNode;
  onSSR?: ReactNode;
}

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

// Replaces react-no-ssr, which is unmaintained and only declares support for
// React 0.14/15. Renders nothing during SSR and the first client render, then
// renders its children once mounted.
const NoSSR = ({ children = null, onSSR = null }: NoSSRProps) => {
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return mounted ? children : onSSR;
};

export default NoSSR;
