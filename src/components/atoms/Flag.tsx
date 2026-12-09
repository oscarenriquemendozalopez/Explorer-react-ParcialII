import type { ReactElement, SyntheticEvent } from "react";

interface FlagProps {
  src: string;
  alt: string;
  isInitiallyVisible: boolean;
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
  isInitiallyVisible,
}: FlagProps): ReactElement {
  const flagUrl = src || `${import.meta.env.BASE_URL}placeholder.webp`;

  return (
    <div className="aspect-[8/5] w-full overflow-hidden">
      <img
        src={flagUrl}
        alt={alt}
        className="block h-full w-full object-contain"
        loading={isInitiallyVisible ? "eager" : "lazy"}
        onError={handleFlagError}
      />
    </div>
  );
}