import { useEffect, useState } from "react";
import PropTypes from "prop-types";

// Replaces react-no-ssr, which is unmaintained and only declares support for
// React 0.14/15. Renders nothing during SSR and the first client render, then
// renders its children once mounted.
const NoSSR = ({ children = null, onSSR = null }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? children : onSSR;
};

NoSSR.propTypes = {
  children: PropTypes.node,
  onSSR: PropTypes.node
};

export default NoSSR;
