import type * as React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'p-heading': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        tag?: string;
        size?: string;
      };
      'p-text': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        size?: string;
        color?: string;
      };
    }
  }
}

export {};
