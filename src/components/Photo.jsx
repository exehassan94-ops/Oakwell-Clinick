import { photoSrcSet, photoUrl } from "../data/photos.js";

/** A responsive, cropped photograph. Images below the fold load lazily by default. */
export function Photo({ id, alt, ratio, sizes, priority = false, position, className = "" }) {
  return (
    <img
      className={`photo ${className}`.trim()}
      src={photoUrl(id, 960, ratio)}
      srcSet={photoSrcSet(id, ratio)}
      sizes={sizes}
      alt={alt}
      width={960}
      height={Math.round(960 / ratio)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={{ "--ratio": String(ratio), objectPosition: position }}
    />
  );
}
