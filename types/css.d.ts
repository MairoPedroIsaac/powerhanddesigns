import "react";

// The design sets CSS custom properties (--d, --x, --i …) in inline styles.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
