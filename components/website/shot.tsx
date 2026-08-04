"use client";

import { useSiteTheme } from "./use-site-theme";

interface ShotProps {
  name: string;
  width: number;
  height: number;
  alt: string;
  loading?: "lazy" | "eager";
  className?: string;
}

// Screenshots are deliberately INVERTED against the site theme: a dark page
// shows a light-mode app capture (and vice versa) so the product reads as a
// lit object sitting on the page rather than blending into the background.
export default function Shot({
  name,
  width,
  height,
  alt,
  loading = "lazy",
  className,
}: ShotProps) {
  const theme = useSiteTheme();
  const shotTheme = theme === "dark" ? "light" : "dark";

  return (
    <img
      src={`/assets/img/shots/${name}-${shotTheme}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}
