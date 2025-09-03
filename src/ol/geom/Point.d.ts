import Geometry from './Geometry';

/**
 * OpenLayers Point geometry class
 */
declare class Point extends Geometry {
  constructor(coordinates: number[]);
  
  /**
   * Get the coordinates of the point
   */
  getCoordinates(): number[];
  
  /**
   * Set the coordinates of the point
   */
  setCoordinates(coordinates: number[]): void;
}

export default Point;