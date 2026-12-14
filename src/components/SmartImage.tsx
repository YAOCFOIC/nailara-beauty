import type { CSSProperties } from "react";
import type { ImageAsset } from "../data/services";
import { imageSrc, srcSet } from "../lib/utils";
import { cn } from "../lib/utils";

type SmartImageProps = {
  image: ImageAsset;
  sizes?: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
  imgClassName?: string;
};

export function SmartImage({
  image,
  sizes = "100vw",
  className,
  priority = false,
  style,
  imgClassName,
}: SmartImageProps) {
  return (
    <img
      src={imageSrc(image.base, image.widths)}
      srcSet={srcSet(image.base, image.widths)}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn(className, imgClassName)}
      style={style}
    />
  );
}
