declare module "react-katex" {
  import type { CSSProperties, ReactNode } from "react";
  interface KaTeXProps {
    math?: string;
    children?: ReactNode;
    block?: boolean;
    errorColor?: string;
    renderError?: (error: Error) => ReactNode;
    settings?: unknown;
    as?: keyof JSX.IntrinsicElements;
    style?: CSSProperties;
    className?: string;
  }
  export const InlineMath: (p: KaTeXProps) => JSX.Element;
  export const BlockMath: (p: KaTeXProps) => JSX.Element;
}

declare module "*.css";
