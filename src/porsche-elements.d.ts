import type * as React from 'react';
declare global {
 namespace JSX {
  interface IntrinsicElements {
   'p-heading': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{tag?:string;size?:string};
   'p-text': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{size?:string;color?:string;weight?:string};
   'p-button-pure': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{icon?:string;type?:string;['hide-label']?:boolean|string};
   'p-link-pure': React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLElement>,HTMLElement>&{icon?:string};
   'p-link': React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLElement>,HTMLElement>&{icon?:string};
   'p-input-search': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{label?:string;name?:string;placeholder?:string;value?:string;clear?:boolean|string;indicator?:boolean|string};
   'p-select': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{label?:string;name?:string;value?:string};
   'p-select-option': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{value?:string};
   'p-table': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{caption?:string};
   'p-table-head': React.HTMLAttributes<HTMLElement>;
   'p-table-head-row': React.HTMLAttributes<HTMLElement>;
   'p-table-head-cell': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{['hide-label']?:boolean|string};
   'p-table-body': React.HTMLAttributes<HTMLElement>;
   'p-table-row': React.HTMLAttributes<HTMLElement> & { key?: React.Key };
   'p-table-cell': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{multiline?:boolean|string};
   'p-tag': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement>&{variant?:string};
  }
 }
}
export {};
