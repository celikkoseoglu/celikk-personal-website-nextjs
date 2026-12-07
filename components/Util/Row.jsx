import PropTypes from "prop-types";
import { row } from "../../stylesheets/components/Util/Row.module.sass";

const Row = ({ className = null, children = null }) => (
  <div className={`${className} ${row}`}>{children}</div>
);

Row.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
};

export default Row;
