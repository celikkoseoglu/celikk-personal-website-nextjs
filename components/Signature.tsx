import styles from "../stylesheets/components/Signature.module.sass";

const { signature, darkSignature } = styles;

interface SignatureProps {
  isDark?: boolean | null;
  className?: string | null;
}

const Signature = ({ isDark = null, className = null }: SignatureProps) => (
  <img
    src="/images/signature.svg"
    alt="signature"
    className={`${signature} ${isDark ? darkSignature : null} ${className}`}
  />
);

export default Signature;
