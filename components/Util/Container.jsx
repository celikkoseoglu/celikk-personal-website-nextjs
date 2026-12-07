import PropTypes from "prop-types";
import {
  container,
  padding
} from "../../stylesheets/components/Util/Container.module.sass";

const Container = ({
  className = null,
  children = null,
  noPadding = false
}) => (
  <div className={`${className} ${container} ${!noPadding && padding}`}>
    {children}
  </div>
);

Container.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  noPadding: PropTypes.bool
};

export default Container;
