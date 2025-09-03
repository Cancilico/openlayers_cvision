import { Extent } from '../extent';

/**
 * OpenLayers Geometry base class
 */
declare class Geometry {
  constructor();
  
  /**
   * Get the extent of the geometry
   */
  getExtent(): Extent;
  
  /**
   * Get the type of geometry
   */
  getType(): string;
  
  /**
   * Clone the geometry
   */
  clone(): Geometry;
  
  /**
   * Rotate the geometry around a coordinate
   */
  rotate(angle: number, anchor: [number, number]): void;
  
  /**
   * Scale the geometry
   */
  scale(sx: number, sy?: number, anchor?: [number, number]): void;
  
  /**
   * Transform the geometry coordinates
   */
  transform(source: string, destination: string): Geometry;
  
  /**
   * Translate the geometry
   */
  translate(deltaX: number, deltaY: number): void;
  
  /**
   * Check if this geometry intersects with the given extent
   */
  intersectsExtent(extent: Extent): boolean;
}

export default Geometry;