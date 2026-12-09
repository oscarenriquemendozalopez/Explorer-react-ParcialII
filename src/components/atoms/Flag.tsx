import type { JSX, SyntheticEvent } from "react";

interface FlagProps {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  className?: string;
  loading?: "eager" | "lazy";
}

function handleFlagError(event: SyntheticEvent<HTMLImageElement>): void {
  const image: HTMLImageElement = event.currentTarget;
  const fallbackUrl = `${import.meta.env.BASE_URL}placeholder.webp`;

  if (image.src === new URL(fallbackUrl, window.location.href).href) {
    return;
  }

  image.src = fallbackUrl;
}

export function Flag({
  src,
  alt,
  fit = "cover",
  className = "",
  loading = "lazy",
}: FlagProps): JSX.Element {
  const flagUrl = src || `${import.meta.env.BASE_URL}placeholder.webp`;
  const fitClassName =
    fit === "contain"
      ? "aspect-3/2 w-full shrink-0 object-contain"
      : "aspect-3/2 w-full shrink-0 object-cover";

  return (
    <img
      className={`${fitClassName} ${className}`.trim()}
      src={flagUrl}
      alt={alt}
      loading={loading}
      onError={handleFlagError}
    />
  );
}