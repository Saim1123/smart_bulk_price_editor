declare module "*.css";

declare const shopify: {
  saveBar: {
    show: (id: string) => Promise<void>;
    hide: (id: string) => Promise<void>;
  };
  toast: {
    show: (message: string) => void;
  };
};

declare namespace React {
  interface ButtonHTMLAttributes<T> {
    variant?: string;
    loading?: boolean;
  }
}

declare namespace JSX {
  interface IntrinsicElements {
    "ui-save-bar": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    >;
    "s-app-nav": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    >;
  }
}
