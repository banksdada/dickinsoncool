import * as React from "react"

/**
 * Plain <img> wrapper. The site hosts its own images (public/img), so the CDN
 * transform/srcset machinery this component used to carry is gone.
 *
 * Props kept for the site components: src, alt, className, ref, plus optional
 * originWidth/originHeight, which set an aspect-ratio on the element so the
 * layout is stable before the image loads.
 */
const Image = React.forwardRef(({ src, originWidth, originHeight, style, ...props }, ref) => {
  if (!src) return null
  const aspectRatio = originWidth && originHeight ? `${originWidth} / ${originHeight}` : undefined
  return <img ref={ref} src={src} {...props} style={{ aspectRatio, ...style }} />
})
Image.displayName = "Image"

export { Image }
