type AppLogoProps = {
  /** Width and height in pixels. */
  size?: number;
  className?: string;
};

/** The app icon served from `public/`. */
export const AppLogo = ({ size = 48, className }: AppLogoProps) => (
  <img src="/favicon.png" alt="Logo" width={size} height={size} className={className} />
);
