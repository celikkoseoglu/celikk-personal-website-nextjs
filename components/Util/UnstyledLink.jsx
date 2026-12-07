import PropTypes from "prop-types";
import { noDecoration } from "../../stylesheets/components/Util/UnstyledLink.module.sass";
import Router from "next/router";

const handler = (href) => Router.push(href);

/* Next Link component can't be styled. This solution creates a link component
 by using the solution here: https://github.com/vercel/next.js/issues/1942 by kennylavender */
const Link = ({ className, children, href, ...rest } = {}) => (
  <a onClick={() => handler(href)} className={className} {...rest}>
    {children}
  </a>
);

const UnstyledLink = ({ className = null, to, children = null }) => (
  <Link className={`${className} ${noDecoration}`} href={to}>
    {children}
  </Link>
);

UnstyledLink.propTypes = {
  className: PropTypes.string,
  to: PropTypes.string.isRequired,
  children: PropTypes.node
};

export default UnstyledLink;
