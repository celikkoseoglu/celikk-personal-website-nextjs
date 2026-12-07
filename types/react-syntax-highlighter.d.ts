// @types/react-syntax-highlighter declares the ESM deep paths and the CJS
// styles/languages, but not the CJS root entry we import to keep server and
// client rendering identical (see components/Blog/Code.tsx).
declare module "react-syntax-highlighter/dist/cjs/index.js" {
  import { PrismLight as PrismLightClass } from "react-syntax-highlighter";

  export const PrismLight: typeof PrismLightClass;
}
