/**
 * OpenLayers Extent type
 * An extent is represented as an array of four numbers: [minX, minY, maxX, maxY]
 */
export type Extent = [number, number, number, number] | number[];

/**
 * Get the center of an extent
 */
export function getCenter(extent: Extent): [number, number];

/**
 * Create an empty extent
 */
export function createEmpty(): Extent;

/**
 * Extend an extent to include another extent or point
 */
export function extend(extent1: Extent, extent2: Extent): Extent;