import { useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter/dist/cjs/index.js";
import { atomDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { FaRegClipboard, FaRegCopy } from "react-icons/fa";
import jsx from "react-syntax-highlighter/dist/cjs/languages/prism/jsx";
import bash from "react-syntax-highlighter/dist/cjs/languages/prism/bash";
import sass from "react-syntax-highlighter/dist/cjs/languages/prism/sass";
import styles from "../../stylesheets/components/Blog/Code.module.sass";

const { copyButton, parentDiv } = styles;

SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("sass", sass);

interface CodeProps {
  language: string;
  source: string;
}

const Code = ({ language, source }: CodeProps) => {
  const [isCopied, setIsCopied] = useState(false);

  return (
    <div className={parentDiv}>
      <CopyToClipboard onCopy={() => setIsCopied(true)} text={source}>
        <button
          type="button"
          aria-label="Copy to Clipboard Button"
          className={copyButton}
        >
          {isCopied ? <FaRegClipboard /> : <FaRegCopy />}
        </button>
      </CopyToClipboard>

      <SyntaxHighlighter language={language} style={atomDark}>
        {source}
      </SyntaxHighlighter>
    </div>
  );
};

export default Code;
