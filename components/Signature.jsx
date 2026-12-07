import PropTypes from "prop-types";
import {
  signature,
  darkSignature
} from "../stylesheets/components/Signature.module.sass";

const Signature = ({ isDark = null, className = null }) => (
  <img
    src="/images/signature.svg"
    alt="signature"
    className={`${signature} ${isDark ? darkSignature : null} ${className}`}
  />
);

Signature.propTypes = {
  isDark: PropTypes.bool,
  className: PropTypes.string
};

export default Signature;
