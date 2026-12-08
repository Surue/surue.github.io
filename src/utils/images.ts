import type { ImageMetadata } from 'astro';

/**
 * Responsive widths for <Image widths={...}>, capped at the source width so
 * small images are never upscaled. The original width is always included.
 */
export function responsiveWidths(image: ImageMetadata, candidates: number[]): number[] {
    const widths = candidates.filter((width) => width < image.width);
    return [...widths, image.width];
}
