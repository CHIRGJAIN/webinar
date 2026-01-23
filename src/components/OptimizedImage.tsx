import { cn } from "@/lib/utils";

type OptimizedImageProps = {
  src: string;
  alt: string;
  className?: string;
  pictureClassName?: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
};

const isRemoteUrl = (url: string) => /^https?:\/\//i.test(url);

const buildImageUrl = (url: string, format?: string) => {
  if (!isRemoteUrl(url)) return url;

  try {
    const parsed = new URL(url);
    if (format) {
      parsed.searchParams.set("fm", format);
    }
    return parsed.toString();
  } catch {
    return url;
  }
};

export function OptimizedImage({
  src,
  alt,
  className,
  pictureClassName,
  width,
  height,
  sizes,
  priority,
  loading,
  decoding = "async",
}: OptimizedImageProps) {
  const shouldPrioritize = Boolean(priority);
  const resolvedLoading = loading ?? (shouldPrioritize ? "eager" : "lazy");
  const imageSrc = buildImageUrl(src);
  const avifSrc = buildImageUrl(src, "avif");
  const webpSrc = buildImageUrl(src, "webp");

  return (
    <picture className={cn("block", pictureClassName)}>
      <source srcSet={avifSrc} type="image/avif" />
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        width={width}
        height={height}
        sizes={sizes}
        loading={resolvedLoading}
        decoding={decoding}
        fetchPriority={shouldPrioritize ? "high" : "auto"}
      />
    </picture>
  );
}
