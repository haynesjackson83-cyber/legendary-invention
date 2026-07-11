declare module "*.css";

declare module "next" {
  export type Metadata = {
    title?: string;
    description?: string;
  };
  export type NextConfig = Record<string, unknown>;
}

declare module "next/link" {
  import type { AnchorHTMLAttributes, ReactNode } from "react";

  export default function Link(
    props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: ReactNode },
  ): JSX.Element;
}

declare module "react" {
  export type ReactNode = unknown;
  export type AnchorHTMLAttributes<T> = Record<string, unknown> & {
    href?: string;
    children?: ReactNode;
  };
}

declare module "react/jsx-runtime" {
  export namespace JSX {
    interface IntrinsicElements {
      [elementName: string]: Record<string, unknown>;
    }
  }

  export const jsx: unknown;
  export const jsxs: unknown;
  export const Fragment: unknown;
}

declare namespace React {
  type ReactNode = unknown;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elementName: string]: Record<string, unknown>;
  }
}
