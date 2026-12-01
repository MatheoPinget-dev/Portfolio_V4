import type { ReactNode } from 'react';

declare module 'react' {
  export interface ViewTransitionProps {
    children?: ReactNode;
    name?: string;
    default?: string | Record<string, string>;
    enter?: string | Record<string, string>;
    exit?: string | Record<string, string>;
    update?: string | Record<string, string>;
    share?: string | Record<string, string>;
  }

  export function ViewTransition(props: ViewTransitionProps): ReactNode;
  export function addTransitionType(type: string): void;
}
