import PropTypes from "prop-types";
import {
  thick,
  main
} from "../../stylesheets/components/Util/HorizontalRuler.module.sass";

const HorizontalRuler = ({ isThick = false, className = null }) => {
  return <hr className={`${className} ${main} ${isThick && thick}`} />;
};

HorizontalRuler.propTypes = {
  isThick: PropTypes.bool,
  className: PropTypes.string
};

export default HorizontalRuler;
