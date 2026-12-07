import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "../../stylesheets/components/Util/UnstyledLink.module.sass";
import Router from "next/router";

const { noDecoration } = styles;

const handler = (href: string) => Router.push(href);

type LinkProps = {
  className?: string | null;
  children?: ReactNode;
  href: string;
} & Omit<
  ComponentPropsWithoutRef<"a">,
  "className" | "children" | "href" | "onClick"
>;

/* Next Link component can't be styled. This solution creates a link component
 by using the solution here: https://github.com/vercel/next.js/issues/1942 by kennylavender */
const Link = ({ className, children, href, ...rest }: LinkProps) => (
  <a onClick={() => handler(href)} className={className ?? undefined} {...rest}>
    {children}
  </a>
);

interface UnstyledLinkProps {
  className?: string | null;
  to: string;
  children?: ReactNode;
}

const UnstyledLink = ({
  className = null,
  to,
  children = null
}: UnstyledLinkProps) => (
  <Link className={`${className} ${noDecoration}`} href={to}>
    {children}
  </Link>
);

export default UnstyledLink;
